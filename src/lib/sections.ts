export const SECTION_IDS = ["about", "role", "experience", "work", "skills", "contact"] as const
export type SectionId = (typeof SECTION_IDS)[number]
