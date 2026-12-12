"""Build the portfolio's local video loop, still and share image.

Requires FFmpeg (libx264, libvpx-vp9, libopus), NumPy and Pillow.
Run with --help for crop and portrait framing overrides.
"""
import argparse
import io
from fractions import Fraction
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

import numpy as np
from PIL import Image, ImageOps


def run(ffmpeg, *args, data=None):
    return subprocess.run(
        [ffmpeg, "-nostdin", "-hide_banner", "-loglevel", "error", "-y", *map(str, args)],
        input=data, stdout=subprocess.PIPE, check=True
    ).stdout


def source_info(ffmpeg, path):
    meta = subprocess.run([ffmpeg, "-hide_banner", "-i", str(path)],
                          capture_output=True, encoding="utf-8", errors="replace").stderr
    video = next(line for line in meta.splitlines() if "Video:" in line)
    width, height = map(int, re.search(r"(\d{2,5})x(\d{2,5})(?=[,\s])", video).groups())
    fps = Fraction(re.search(r"([\d.]+) fps", video)[1]).limit_denominator(1001)
    hours, minutes, seconds = re.search(r"Duration: (\d+):(\d+):([\d.]+)", meta).groups()
    duration = int(hours)*3600 + int(minutes)*60 + float(seconds)
    return width, height, fps, duration


def body_crop(ffmpeg, path, width, height, duration):
    # Measure the silhouette against a plain studio wall in several poses.
    bounds = []
    for second in [0, duration * .4, duration * .8]:
        frame = run(ffmpeg, "-ss", second, "-i", path, "-frames:v", 1,
                    "-vf", "scale=320:-2,format=gray", "-f", "image2pipe", "-c:v", "pgm", "-")
        gray = np.asarray(Image.open(io.BytesIO(frame)))
        y, x = np.where(gray < 135)
        if not len(x):
            continue
        bounds.append((x.min()/gray.shape[1], x.max()/gray.shape[1],
                       y.min()/gray.shape[0], y.max()/gray.shape[0]))
    if not bounds:
        raise ValueError("No silhouette against a light background. Supply --crop W:H:X:Y.")
    left, right = min(b[0] for b in bounds)*width, max(b[1] for b in bounds)*width
    top, bottom = min(b[2] for b in bounds)*height, max(b[3] for b in bounds)*height
    h = min(height, width*1.25, max((bottom-top)*1.14, (right-left)*1.4))
    # Size in multiples of ten preserves an exact 4:5 aspect and even chroma coordinates.
    h = int(h // 10)*10
    w = h*4//5
    x = 2*int(np.clip((left+right-w)/2, 0, width-w)//2)
    y = 2*int(np.clip((top+bottom-h)/2, 0, height-h)//2)
    return f"{w}:{h}:{x}:{y}"


def portrait_assets(photo, hero, public, portrait_box):
    if photo:
        with Image.open(photo) as original:
            source = ImageOps.exif_transpose(original).convert("RGB")
            width, height = source.size
            box = tuple(round(n*s) for n, s in zip(portrait_box, (width,height,width,height)))
            portrait = ImageOps.fit(source.crop(box), (480,600), Image.Resampling.LANCZOS)
            share_width = min(width, int((box[2]-box[0])*2))
            share_height = round(share_width*630/1200)
            left = int(np.clip((box[0]+box[2]-share_width)/2, 0, width-share_width))
            top = int(np.clip(box[1]-.13*share_height, 0, height-share_height))
            share = source.crop((left,top,left+share_width,top+share_height))
    else:
        with Image.open(hero/"poster.webp") as poster:
            share = poster.copy()
            portrait = ImageOps.fit(poster.crop((180,0,588,510)), (480,600), Image.Resampling.LANCZOS)
    gray = ImageOps.grayscale(portrait).convert("RGB")
    gray.save(public/"portrait-bust.webp", quality=88, method=6)
    # A full-bleed, face-centered crop also reads at small social-card sizes.
    ImageOps.fit(ImageOps.grayscale(share), (1200,630), Image.Resampling.LANCZOS, centering=(.5,.33)).save(
        public/"og.jpg", quality=90, optimize=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("video", type=Path)
    parser.add_argument("--photo", type=Path)
    parser.add_argument("--crop", help="Override automatically measured video crop W:H:X:Y")
    parser.add_argument("--portrait-box", type=float, nargs=4, default=(.288,.315,.694,.696),
                        metavar=("LEFT", "TOP", "RIGHT", "BOTTOM"),
                        help="Photo crop in fractional coordinates, default fits the supplied portrait")
    parser.add_argument("--ffmpeg", default=shutil.which("ffmpeg") or "ffmpeg")
    parser.add_argument("--public", type=Path, default=Path(__file__).resolve().parents[1]/"public")
    args = parser.parse_args()
    ff = args.ffmpeg
    width,height,fps,source_duration = source_info(ff, args.video)
    frames = int(min(10,source_duration)*fps)
    fade_frames = round(float(fps)*.5)
    if frames <= 2*fade_frames:
        raise ValueError("Source must exceed one second")
    duration = float(frames/fps)
    fade = float(fade_frames/fps)
    crop = args.crop or body_crop(ff, args.video, width, height, duration)
    print(f"Source {width}x{height} at {fps} fps; crop {crop}; {frames-fade_frames} output frames", flush=True)
    hero = args.public/"hero"
    hero.mkdir(parents=True, exist_ok=True)
    rate = 48000
    samples = round(duration*rate)
    overlap = round(fade*rate)
    raw = run(ff,"-i",args.video,"-map","0:a:0","-t",duration,"-ac",2,"-ar",rate,"-f","f32le","-")
    pcm = np.frombuffer(raw,dtype="<f4").reshape(-1,2)[:samples]
    if len(pcm)<samples:
        pcm = np.pad(pcm,((0,samples-len(pcm)),(0,0)))
    # Start after the overlap. End in the opening phrase, immediately before that start.
    weight = (.5-.5*np.cos(np.linspace(0,np.pi,overlap,dtype=np.float32)))[:,None]
    mixed = pcm[-overlap:]*(1-weight) + pcm[:overlap]*weight
    audio = np.concatenate([pcm[overlap:-overlap],mixed]).astype("<f4")
    filters = (
        f"[0:v]trim=end_frame={frames},crop={crop},scale=768:960:flags=lanczos,setsar=1,"
        "colorlevels=rimax=0.98:gimax=0.98:bimax=0.98,"
        # Remove chroma and lift the neutral studio wall for multiply blending on paper.
        "hue=s=0,eq=contrast=1.06:brightness=0.013,format=yuv444p,split[body][opening];"
        f"[body]trim=start_frame={fade_frames},setpts=PTS-STARTPTS,fps={fps}[a];"
        f"[opening]trim=end_frame={fade_frames},setpts=PTS-STARTPTS,fps={fps}[b];"
        f"[a][b]xfade=transition=fade:duration={fade:.9f}:offset={duration-2*fade:.9f},"
        "format=yuv420p[v]"
    )
    with tempfile.TemporaryDirectory() as temp:
        audio_path = Path(temp)/"loop.f32"
        master = Path(temp)/"loop.mkv"
        audio.tofile(audio_path)
        run(ff,"-filter_complex_threads",2,"-i",args.video,"-f","f32le","-ar",rate,"-ac",2,
            "-i",audio_path,"-filter_complex",filters,"-map","[v]","-map","1:a:0",
            "-c:v","ffv1","-threads",3,"-c:a","pcm_f32le",master)
        run(ff,"-i",master,"-c:v","libx264","-threads",3,"-pix_fmt","yuv420p","-crf",24,
            "-preset","slow","-c:a","aac","-b:a","96k","-movflags","+faststart",hero/"hero.mp4")
        run(ff,"-i",master,"-c:v","libvpx-vp9","-threads",3,"-row-mt",1,"-cpu-used",4,
            "-crf",36,"-b:v",0,"-c:a","libopus","-b:a","80k",hero/"hero.webm")
        run(ff,"-i",master,"-frames:v",1,"-quality",85,hero/"poster.webp")
    portrait_assets(args.photo,hero,args.public,args.portrait_box)


if __name__ == "__main__":
    main()
