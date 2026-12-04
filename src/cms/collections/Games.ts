import type { CollectionConfig } from 'payload'
import { adminOnly, publishedOrStaff, slugify, staffOnly } from '../access'
export const Games: CollectionConfig = {
  slug: 'games',
  labels: { singular: 'Game', plural: 'Games' },
  admin: { useAsTitle: 'title', defaultColumns: ['title','developmentStatus','_status','updatedAt'], group: 'Content' },
  access: { read: publishedOrStaff, create: staffOnly, update: staffOnly, delete: adminOnly },
  versions: { drafts: true, maxPerDoc: 30 },
  hooks: { beforeValidate: [({data}) => { if (data?.title && !data?.slug) data.slug = slugify(String(data.title)); return data }] },
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 120 },
    { name: 'slug', type: 'text', required: true, unique: true, index: true, admin: { position: 'sidebar' } },
    { name: 'summary', type: 'textarea', required: true, maxLength: 500 },
    { name: 'genre', type: 'text', maxLength: 80 },
    { name: 'body', type: 'richText' },
    { name: 'developmentStatus', type: 'select', defaultValue: 'in-development', required: true,
      options: [{label:'In development',value:'in-development'},{label:'Coming soon',value:'coming-soon'},{label:'Early access',value:'early-access'},{label:'Released',value:'released'}] },
    { name: 'platforms', type: 'select', hasMany: true, options: [
      {label:'Windows',value:'windows'},{label:'macOS',value:'macos'},{label:'Linux',value:'linux'},
      {label:'Android',value:'android'},{label:'iOS',value:'ios'},{label:'Web',value:'web'}] },
    { name: 'cover', type: 'upload', relationTo: 'media' },
    { name: 'gallery', type: 'array', maxRows: 24, fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true },{name:'caption',type:'text'}] },
    { name: 'trailerURL', type: 'text', label: 'Trailer URL' },
    { name: 'websiteURL', type: 'text', label: 'Official game website' },
    { name: 'downloadURL', type: 'text', label: 'Download / store URL' },
    { name: 'communityURL', type: 'text', label: 'Community URL' },
    { name: 'featured', type: 'checkbox', defaultValue: false },
    { name: 'seoDescription', type: 'textarea', maxLength: 200 },
  ],
}
