import type { CollectionConfig } from 'payload'
import { adminOnly, publishedOrStaff, slugify, staffOnly } from '../access'
export const Jobs: CollectionConfig = {
  slug: 'jobs', labels: { singular: 'Career listing', plural: 'Careers' },
  admin: { useAsTitle: 'title', group: 'Content' },
  access: { read: publishedOrStaff, create: staffOnly, update: staffOnly, delete: adminOnly },
  versions: { drafts: true, maxPerDoc: 15 },
  hooks: { beforeValidate: [({data})=>{if(data?.title && !data?.slug)data.slug=slugify(String(data.title));return data}] },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'department', type: 'text' },
    { name: 'location', type: 'text' },
    { name: 'remote', type: 'checkbox', defaultValue: false },
    { name: 'details', type: 'richText' },
    { name: 'applyURL', type: 'text', label: 'Application URL' },
  ],
}
