import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'

export default defineConfig({
  name: 'partosolar-cms',
  title: 'Partosolar CMS',
  projectId: 'ofn64qdk',
  dataset: 'production',
  basePath: '/studio',
  plugins: [deskTool()],
  schema: {
    types: [
      {
        name: 'product',
        type: 'document',
        title: 'Product',
        fields: [
          { name: 'slug', type: 'slug', title: 'Slug', options: { source: 'name.en' } },
          { name: 'name', type: 'object', title: 'Name (EN/FA)', fields: [
            { name: 'en', type: 'string', title: 'English' },
            { name: 'fa', type: 'string', title: '?????' }
          ]},
          { name: 'shortDesc', type: 'object', title: 'Short Description', fields: [
            { name: 'en', type: 'text', title: 'English' },
            { name: 'fa', type: 'text', title: '?????' }
          ]},
          { name: 'category', type: 'string', title: 'Category', options: {
            list: [
              { title: 'Panels', value: 'panels' },
              { title: 'Inverters', value: 'inverters' },
              { title: 'Storage', value: 'storage' },
              { title: 'Electrical', value: 'electrical' },
              { title: 'Systems', value: 'systems' }
            ]
          }},
          { name: 'manufacturer', type: 'string', title: 'Manufacturer' },
          { name: 'featured', type: 'boolean', title: 'Featured Product' },
          { name: 'datasheet', type: 'file', title: 'Datasheet PDF' },
          { name: 'specs', type: 'array', title: 'Specifications', of: [{
            type: 'object',
            fields: [
              { name: 'label', type: 'object', fields: [
                { name: 'en', type: 'string', title: 'English' },
                { name: 'fa', type: 'string', title: '?????' }
              ]},
              { name: 'value', type: 'string', title: 'Value' }
            ]
          }]},
          { name: 'image', type: 'image', title: 'Product Image', options: { hotspot: true } }
        ]
      },
      {
        name: 'project',
        type: 'document',
        title: 'Project',
        fields: [
          { name: 'slug', type: 'slug', title: 'Slug', options: { source: 'name.en' } },
          { name: 'name', type: 'object', title: 'Name', fields: [
            { name: 'en', type: 'string', title: 'English' },
            { name: 'fa', type: 'string', title: '?????' }
          ]},
          { name: 'title', type: 'object', title: 'Title', fields: [
            { name: 'en', type: 'string', title: 'English' },
            { name: 'fa', type: 'string', title: '?????' }
          ]},
          { name: 'location', type: 'object', title: 'Location', fields: [
            { name: 'en', type: 'string', title: 'English' },
            { name: 'fa', type: 'string', title: '?????' }
          ]},
          { name: 'country', type: 'object', title: 'Country', fields: [
            { name: 'en', type: 'string', title: 'English' },
            { name: 'fa', type: 'string', title: '?????' }
          ]},
          { name: 'capacity', type: 'string', title: 'Capacity (e.g. 120 MW)' },
          { name: 'type', type: 'object', title: 'Type', fields: [
            { name: 'en', type: 'string', title: 'English' },
            { name: 'fa', type: 'string', title: '?????' }
          ]},
          { name: 'technology', type: 'object', title: 'Technology', fields: [
            { name: 'en', type: 'string', title: 'English' },
            { name: 'fa', type: 'string', title: '?????' }
          ]},
          { name: 'year', type: 'number', title: 'Year' },
          { name: 'description', type: 'object', title: 'Description', fields: [
            { name: 'en', type: 'text', title: 'English' },
            { name: 'fa', type: 'text', title: '?????' }
          ]},
          { name: 'status', type: 'string', title: 'Status', options: {
            list: [
              { title: 'Completed', value: 'completed' },
              { title: 'In Progress', value: 'in-progress' },
              { title: 'Planned', value: 'planned' }
            ]
          }},
          { name: 'image', type: 'image', title: 'Project Image', options: { hotspot: true } }
        ]
      },
      {
        name: 'contactMessage',
        type: 'document',
        title: 'Contact Message',
        fields: [
          { name: 'name', type: 'string', title: 'Name' },
          { name: 'email', type: 'string', title: 'Email' },
          { name: 'phone', type: 'string', title: 'Phone' },
          { name: 'message', type: 'text', title: 'Message' },
          { name: 'createdAt', type: 'datetime', title: 'Created At' }
        ]
      }
    ]
  }
})
