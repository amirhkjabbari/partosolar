import { createClient } from '@sanity/client'

export const client = createClient({
  projectId: 'ofn64qdk',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
})
