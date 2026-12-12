import Image from "next/image";

export const BRAND: Readonly<Record<string, string>> = {
  Java: "java",
  Python: "python",
  JavaScript: "javascript",
  HTML: "html5",
  CSS: "css3",
  "Spring Boot": "spring",
  Hibernate: "hibernate",
  "React.js": "react",
  Vite: "vitejs",
  "Node.js": "nodejs",
  FastAPI: "fastapi",
  Apex: "apex",
  Git: "git",
  GitHub: "github",
  "VS Code": "vscode",
  Eclipse: "eclipse",
  Salesforce: "salesforce",
  "Lightning Web Components": "salesforce",
  "Google Cloud": "googlecloud",
  YOLOv8: "yolo",
  MediaPipe: "mediapipe",
  OpenCV: "opencv",
  PyTorch: "pytorch",
  TensorFlow: "tensorflow",
};

// Path data for original, single-stroke illustrations of skills without a supplied brand mark.
const database =
  "M6 8C6 4 26 4 26 8S6 12 6 8ZM6 8V23C6 28 26 28 26 23V8M6 15C6 20 26 20 26 15";
export const CONCEPT: Readonly<Record<string, string>> = {
  SQL: database,
  "Relational databases": "M4 6H13V13H4ZM19 19H28V26H19ZM8.5 13V22.5H19",
  "REST APIs": "M11 7L4 16L11 25M21 7L28 16L21 25M18 6L14 26",
  DeepFace:
    "M5 12V5H12M20 5H27V12M27 20V27H20M12 27H5V20M11 13H12M20 13H21M16 14V18H14M11 21Q16 25 21 21",
  "Technical Writing":
    "M8 4H20L25 9V28H8ZM19 4V10H25M12 15H21M12 19H21M12 23H18",
  Teamwork:
    "M10 14A4 4 0 1 0 10 6A4 4 0 1 0 10 14ZM22 14A4 4 0 1 0 22 6A4 4 0 1 0 22 14ZM3 26V23Q3 17 10 17Q17 17 17 23V26M19 18Q29 15 29 24V26",
  "Continuous Learning":
    "M3 7Q10 5 16 10Q22 5 29 7V24Q21 22 16 27Q10 22 3 24ZM16 10V27",
};

export function isBrand(name: string): boolean {
  return Object.prototype.hasOwnProperty.call(BRAND, name);
}

type TechLogoProps = { name: string; size?: number; className?: string };

export function TechLogo({ name, size = 24, className }: TechLogoProps) {
  if (isBrand(name)) {
    return (
      <Image
        unoptimized
        src={`/logos/${BRAND[name]}.svg`}
        alt=""
        width={size}
        height={size}
        className={className}
        style={{
          width: size,
          height: size,
          maxWidth: "100%",
          objectFit: "contain",
        }}
      />
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      className={className}
      strokeWidth="1.4"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={CONCEPT[name] ?? "M12 8L4 16L12 24M20 8L28 16L20 24"} />
    </svg>
  );
}

export default TechLogo;
