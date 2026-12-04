import type { CollectionConfig } from 'payload'
import { adminOnly, publishedOrStaff, slugify, staffOnly } from '../access'
export const Posts: CollectionConfig = {
  slug: 'posts', labels: { singular: 'News post', plural: 'News & updates' },
  admin: { useAsTitle: 'title', group: 'Content', defaultColumns: ['title','publishedAt','_status','updatedAt'] },
  access: { read: publishedOrStaff, create: staffOnly, update: staffOnly, delete: adminOnly },
  versions: { drafts: true, maxPerDoc: 40 },
  hooks: { beforeValidate: [({data})=> { if(data?.title && !data?.slug) data.slug=slugify(String(data.title)); return data }] },
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 140 },
    { name: 'slug', type: 'text', required: true, unique: true, index: true, admin: { position: 'sidebar' } },
    { name: 'excerpt', type: 'textarea', required: true, maxLength: 400 },
    { name: 'body', type: 'richText', required: true },
    { name: 'cover', type: 'upload', relationTo: 'media' },
    { name: 'category', type: 'select', defaultValue: 'studio', options: [{label:'Studio',value:'studio'},{label:'Development',value:'development'},{label:'Game announcement',value:'games'},{label:'Community',value:'community'}] },
    { name: 'publishedAt', type: 'date', defaultValue: () => new Date().toISOString(), admin: { date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'seoDescription', type: 'textarea', maxLength: 200 },
  ],
}
