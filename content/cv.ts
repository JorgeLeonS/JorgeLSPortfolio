/** The CV, shown in a viewer modal (components/cv) instead of downloading straight away. */
export const cv = {
  pdf: "/cv/Jorge-Leon-Salas-CV.pdf",
  fileName: "Jorge-Leon-Salas-CV.pdf",
  /** Page 1 rendered by `npm run cv`, for phones and browsers without a PDF viewer. */
  preview: { src: "/cv/Jorge-Leon-Salas-CV.webp", width: 1545, height: 2000 },
} as const;
