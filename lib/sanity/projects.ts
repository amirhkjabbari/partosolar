import { client } from './client'
import { PROJECTS_QUERY, PROJECT_BY_SLUG_QUERY } from './queries'

export interface Project {
  _id: string
  slug: { current: string }
  name: { en: string; fa: string }
  title: { en: string; fa: string }
  location: { en: string; fa: string }
  country: { en: string; fa: string }
  capacity: string
  type: { en: string; fa: string }
  technology: { en: string; fa: string }
  year: number
  description: { en: string; fa: string }
  status: string
  image?: any
}

export async function getProjects(): Promise<Project[]> {
  return await client.fetch(PROJECTS_QUERY)
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return await client.fetch(PROJECT_BY_SLUG_QUERY, { slug })
}
