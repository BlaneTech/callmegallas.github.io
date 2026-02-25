export interface HeroData {
  headline: string
  subtitle: string
  name: string
  title: string
  availability_text: string
}

export interface HeroBadge {
  id: string
  label: string
  icon_name: string
  sort_order: number
}

export interface AboutData {
  heading: string
  description: string
}

export interface AboutStat {
  id: string
  value: string
  label: string
  icon_name: string
  sort_order: number
}

export interface ExperienceData {
  id: string
  period: string
  role: string
  company: string
  location: string
  description: string
  tasks: string[]
  tags: string[]
  sort_order: number
}

export interface SkillGroup {
  id: string
  title: string
  description: string
  icon_name: string
  items: string[]
  sort_order: number
}

export interface SoftSkill {
  id: string
  label: string
  icon_name: string
  sort_order: number
}

export interface EducationData {
  id: string
  period: string
  title: string
  subtitle: string | null
  institution: string
  location: string
  sort_order: number
}

export interface LanguageData {
  id: string
  language: string
  level: string
  percent: number
  sort_order: number
}

export interface InterestData {
  id: string
  label: string
  sort_order: number
}

export interface ContactData {
  heading: string
  description: string
  location_text: string
  location_subtitle: string
}

export interface ContactLink {
  id: string
  label: string
  href: string
  icon_name: string
  subtitle: string
  external: boolean
  sort_order: number
}
