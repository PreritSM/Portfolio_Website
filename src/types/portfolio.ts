export interface Project {
  slug: string
  title: string
  status?: string
  metrics?: string[]
  details: string[]
  whatIDid: string[]
  githubUrl?: string
  /** Kept in data but not rendered on the site. */
  hidden?: boolean
}

export interface FocusArea {
  title: string
  description: string
  projectSlug: string
}

export interface CareerEntry {
  role: string
  from: string
  to: string
  points: string[]
}

export interface SkillGroup {
  title: string
  skills: string[]
}
