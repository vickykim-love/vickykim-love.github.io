export type Lang = "en" | "ko"

/** Inline emphasis: wrap text in **double asterisks** to render it bold/ink. */
export type RichText = string

export interface Stat {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  label: string
}

export interface Highlight {
  title: string
  metric?: string
  body: RichText
}

export interface Brand {
  name: string
  tag: string
  body: string
  href?: string
  linkLabel?: string
}

export interface ExperienceItem {
  period: string
  title: string
  org: string
  location: string
  bullets: RichText[]
  current?: boolean
}

export interface CaseStudy {
  id: string
  /** Optional screenshot in /public (e.g. "work/creative-engine.jpg"); falls back to abstract cover art. */
  cover?: string
  /** Optional campaign creative images displayed inside the case study modal. */
  gallery?: string[]
  /** Optional campaign video displayed inside the case study modal. */
  video?: { src: string; poster?: string }
  /** Optional external links (e.g. live Instagram Reel, campaign page) shown in the modal. */
  links?: { href: string; label: string }[]
  category: string
  title: string
  summary: string
  metrics: string[]
  challenge: string
  approach: string[]
  result: RichText
  tags: string[]
}

export interface Content {
  meta: { title: string; description: string }
  a11y: { skip: string; langToggle: string; openMenu: string; closeMenu: string }
  nav: {
    about: string
    role: string
    experience: string
    work: string
    skills: string
    contact: string
    resume: string
  }
  hero: {
    location: string
    availability: string
    firstName: string
    lastName: string
    role: string
    tagline: string
    specialties: string
    ctaEmail: string
    ctaLinkedIn: string
    ctaResume: string
    photoAlt: string
    dashboard: {
      title: string
      revenue: string
      revenueValue: string
      revenueDelta: string
      channelsTitle: string
      channels: { name: string; value: string; share: number }[]
    }
  }
  stats: Stat[]
  about: {
    label: string
    greeting: string
    name: string
    paragraphs: RichText[]
    factsLabel: string
    facts: { label: string; value: string }[]
  }
  role: {
    label: string
    title: string
    company: string
    meta: string
    summary: RichText[]
    highlightsLabel: string
    highlights: Highlight[]
    brandsLabel: string
    brands: Brand[]
  }
  experience: { label: string; present: string; items: ExperienceItem[] }
  work: {
    label: string
    intro: string
    all: string
    viewCase: string
    challengeLabel: string
    approachLabel: string
    resultLabel: string
    items: CaseStudy[]
  }
  skills: {
    label: string
    groups: { name: string; items: string[] }[]
    educationLabel: string
    education: { school: string; degree: string; detail: string }[]
    certsLabel: string
    certs: string[]
    languagesLabel: string
    languages: { name: string; level: string }[]
  }
  contact: {
    label: string
    heading: string
    headingAccent: string
    body: string
    emailCta: string
    linkedinCta: string
    resumeCta: string
  }
  emailDialog: {
    title: string
    description: string
    copy: string
    copied: string
    openGmail: string
    openMail: string
    close: string
  }
  command: {
    trigger: string
    placeholder: string
    empty: string
    navigate: string
    actions: string
    language: string
    switchTo: string
    copyEmail: string
    emailMe: string
    openLinkedIn: string
    printResume: string
    backToTop: string
  }
  footer: { rights: string; backToTop: string }
}
