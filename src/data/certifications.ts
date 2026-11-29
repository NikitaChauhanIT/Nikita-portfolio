export interface Certification {
  id: string;
  title: string;
  issuer: string;
  dateLabel: string;
  filename: string;
  format: "image" | "pdf";
  width?: number;
  height?: number;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: "ai-qa-agentic-testing",
    title: "AI QA Certification: Mastering Agentic Testing",
    issuer: "Testsigma Academy",
    dateLabel: "Completed November 5, 2026",
    filename: "AI QA Certification Mastering Agentic Testing.png",
    format: "image",
    width: 2080,
    height: 1354,
  },
  {
    id: "data-analytics-ai-webinar",
    title: "Data Analytics with AI",
    issuer: "TOPS Technologies",
    dateLabel: "Issued October 11, 2026",
    filename: "Data Analytics with AI – Webinar.jpg",
    format: "image",
    width: 482,
    height: 341,
  },
  {
    id: "hackers-vs-ai-webinar",
    title: "Hackers vs AI: The Future of Cyber Security in 2026",
    issuer: "TOPS Technologies",
    dateLabel: "Issued October 17, 2026",
    filename: "Hackers vs AI The Future of Cyber Security in 2026.jpg",
    format: "image",
    width: 482,
    height: 341,
  },
  {
    id: "planning-generative-ai",
    title: "Planning a Generative AI Project",
    issuer: "AWS Training & Certification",
    dateLabel: "Completed October 14, 2026",
    filename: "Planning a Generative AI.pdf",
    format: "pdf",
  },
  {
    id: "security-governance-ai",
    title: "Security, Compliance, and Governance for AI Solutions",
    issuer: "AWS Training & Certification",
    dateLabel: "Completed August 23, 2026",
    filename: "Security, Compliance, and Governance for AI Solutions.pdf",
    format: "pdf",
  },
];

export const getCertificationAssetPath = (filename: string) => {
  const basePath =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/Nikita-portfolio")
      ? "/Nikita-portfolio"
      : "";
  return `${basePath}/Certificates/${encodeURIComponent(filename).replace(/%2C/gi, ",")}`;
};
