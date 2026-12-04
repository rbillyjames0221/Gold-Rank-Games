import type { CollectionConfig } from 'payload'
import { adminOnly, publishedOrStaff, slugify, staffOnly } from '../access'
export const Pages: CollectionConfig = {
  slug: 'pages', labels: { singular: 'Page', plural: 'Site pages' },
  admin: { useAsTitle: 'title', group: 'Content' },
  access: { read: publishedOrStaff, create: staffOnly, update: staffOnly, delete: adminOnly },
  versions: { drafts: true, maxPerDoc: 25 },
  hooks: { beforeValidate: [({data})=>{ if(data?.title && !data?.slug) data.slug=slugify(String(data.title)); return data }] },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'intro', type: 'textarea', maxLength: 500 },
    { name: 'body', type: 'richText' },
    { name: 'seoDescription', type: 'textarea', maxLength: 200 },
  ],
}
