import { client } from './client'
import { PRODUCTS_QUERY, PRODUCT_BY_SLUG_QUERY } from './queries'
import imageUrlBuilder from '@sanity/image-url'

const builder = imageUrlBuilder(client)

export function urlFor(source: any) {
  return builder.image(source)
}

export interface Product {
  _id: string
  slug: { current: string }
  name: { en: string; fa: string }
  shortDesc: { en: string; fa: string }
  category: string
  manufacturer: string
  featured: boolean
  specs: Array<{ label: { en: string; fa: string }; value: string }>
  image?: any
}

export async function getProducts(): Promise<Product[]> {
  return await client.fetch(PRODUCTS_QUERY)
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return await client.fetch(PRODUCT_BY_SLUG_QUERY, { slug })
}
