export type ProjectStatus = 'active' | 'beta' | 'wip' | 'archived' | 'deprecated'
export type ProjectType = 'web-app' | 'script' | 'tool' | 'ios-app' | 'cli'

export interface Project {
  id: string
  name: string
  tagline: string
  description: string
  tags: string[]
  tech: string[]
  status: ProjectStatus
  type: ProjectType
  url: string | null
  repo: string | null
  cover: string | null
  accentColor?: string
  featured: boolean
  builtAt: string
}
