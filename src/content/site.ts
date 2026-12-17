/**
 * Language-independent profile settings.
 */
export const site = {
  name: "ChaeYoung Kim",
  email: "biz.vickykim@gmail.com",
  linkedin: "https://www.linkedin.com/in/victoria-cy-kim/",
  instagram: "https://www.instagram.com/vickyful_/",
  /** Put a PDF in /public (e.g. public/resume.pdf) and set "resume.pdf". Empty = print-to-PDF fallback. */
  resumeFile: "ChaeYoung_Kim_Resume.pdf",
  /** Put a portrait in /public (e.g. public/vicky.jpg) and set "vicky.jpg". Empty = monogram placeholder. */
  photoFile: "vicky.jpg",
} as const

export const asset = (file: string) => `${import.meta.env.BASE_URL}${file}`
