// Products
export const PRODUCTS_QUERY = '*[_type == "product"] | order(_createdAt desc)'

export const PRODUCT_BY_SLUG_QUERY = '*[_type == "product" && slug.current == $slug][0]'

// Projects
export const PROJECTS_QUERY = '*[_type == "project"] | order(year desc)'

export const PROJECT_BY_SLUG_QUERY = '*[_type == "project" && slug.current == $slug][0]'

// Contact Messages
export const CONTACT_MESSAGES_QUERY = '*[_type == "contactMessage"] | order(createdAt desc)'
