export type Lang = "en" | "ko";

/** Inline emphasis: wrap text in **double asterisks** to render it bold/ink. */
export type RichText = string;

export interface Stat {
	categoryId: string;
	categoryNumber: string;
	category: string;
	value: number;
	prefix?: string;
	suffix?: string;
	decimals?: number;
	label: string;
	context: string;
}

export interface Highlight {
	title: string;
	metric?: string;
	body: RichText;
}

export interface Brand {
	name: string;
	tag: string;
	body: string;
	logo?: string;
	href?: string;
	linkLabel?: string;
}

export interface ExperienceItem {
	period: string;
	title: string;
	org: string;
	location: string;
	bullets: RichText[];
	current?: boolean;
}

export interface ReelPreview {
	poster: string;
	href: string;
	handle: string;
	caption: string;
	badge?: string;
}

export interface IgProfilePreview {
	href: string;
	handle: string;
	displayName: string;
	statsLabel: string;
	bio: string;
	tiles: string[];
}

export interface BoothProgram {
	name: string;
	mechanic: string;
	reward?: string;
	goal: string;
}

export interface CaseStudyBlock {
	badge: string;
	title: string;
	contribution?: string;
	problem: RichText[];
	action: RichText[];
	result: RichText[];
}

export interface CampaignDetails {
	venue?: string;
	target?: string;
	programsTitle?: string;
	mediaTitle?: string;
	programs?: BoothProgram[];
	casesTitle?: string;
	cases?: CaseStudyBlock[];
}

export interface CampaignItem {
	id: string;
	brand: string;
	period?: string;
	title: string;
	summary: string;
	metrics: { value: string; label: string }[];
	roleCards?: { label: string; detail: string }[];
	featuredLink?: { label: string; sublabel?: string; href: string };
	highlights: RichText[];
	cover?: string;
	gallery?: string[];
	video?: { src: string; poster?: string; caption?: string };
	videos?: { src: string; poster?: string; caption?: string }[];
	reel?: ReelPreview;
	reels?: ReelPreview[];
	igProfile?: IgProfilePreview;
	details?: CampaignDetails;
	detailCta?: string;
	mediaBadge?: string;
	footnote?: string;
	links?: { href: string; label: string }[];
	tags?: string[];
}

export interface WorkCategory {
	id: string;
	label: string;
	headline: string;
	description: string;
	layout?: "featured-first" | "stacked" | "modal-cards";
	campaigns: CampaignItem[];
}

export interface Content {
	meta: { title: string; description: string };
	a11y: {
		skip: string;
		langToggle: string;
		openMenu: string;
		closeMenu: string;
	};
	nav: {
		about: string;
		role: string;
		experience: string;
		work: string;
		skills: string;
		contact: string;
		resume: string;
	};
	hero: {
		location: string;
		availability: string;
		firstName: string;
		lastName: string;
		role: string;
		tagline: string;
		specialties: string;
		ctaEmail: string;
		ctaLinkedIn: string;
		ctaInstagram: string;
		ctaResume: string;
		photoAlt: string;
		badge: {
			status: string;
			languages: string;
			subtitle: string;
		};
	};
	statsHeader: {
		eyebrow: string;
		subtitle: string;
	};
	stats: Stat[];
	about: {
		label: string;
		greeting: string;
		name: string;
		paragraphs: RichText[];
		factsLabel: string;
		facts: { label: string; value: string }[];
	};
	role: {
		label: string;
		title: string;
		company: string;
		meta: string;
		summary: RichText[];
		highlightsLabel: string;
		highlights: Highlight[];
		brandsLabel: string;
		brands: Brand[];
	};
	experience: { label: string; present: string; items: ExperienceItem[] };
	work: {
		label: string;
		intro: string;
		all: string;
		categories: WorkCategory[];
	};
	skills: {
		label: string;
		groups: { name: string; items: string[] }[];
		educationLabel: string;
		education: { school: string; degree: string; detail: string }[];
		certsLabel: string;
		certs: string[];
		languagesLabel: string;
		languages: { name: string; level: string }[];
	};
	contact: {
		label: string;
		heading: string;
		headingAccent: string;
		body: string;
		emailCta: string;
		linkedinCta: string;
		instagramCta: string;
		resumeCta: string;
	};
	emailDialog: {
		title: string;
		description: string;
		copy: string;
		copied: string;
		openGmail: string;
		openMail: string;
		close: string;
	};
	command: {
		trigger: string;
		placeholder: string;
		empty: string;
		navigate: string;
		actions: string;
		language: string;
		switchTo: string;
		copyEmail: string;
		emailMe: string;
		openLinkedIn: string;
		openInstagram: string;
		printResume: string;
		backToTop: string;
	};
	footer: { rights: string; backToTop: string };
}
