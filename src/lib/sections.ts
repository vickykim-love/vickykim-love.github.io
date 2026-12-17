export const SECTION_IDS = [
	"role",
	"work",
	"about",
	"experience",
	"skills",
	"contact",
] as const;
export type SectionId = (typeof SECTION_IDS)[number];
