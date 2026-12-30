import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import { product, project, contact, about, hero, siteSettings } from './schema'

export default defineConfig({
  name: 'partosolar',
  title: 'Partosolar CMS',
  projectId: 'kokl0hfk',
  dataset: 'production',
  plugins: [deskTool()],
  schema: {
    types: [product, project, contact, about, hero, siteSettings],
  },
})
