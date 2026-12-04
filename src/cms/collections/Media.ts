import type { CollectionConfig } from 'payload'
import { staffOnly, adminOnly } from '../access'
export const Media: CollectionConfig = {
  slug: 'media',
  admin: { useAsTitle: 'alt', group: 'Content' },
  upload: { staticDir: 'media', mimeTypes: ['image/*','video/mp4','video/webm'], imageSizes: [
    { name: 'thumbnail', width: 420, height: 320, position: 'centre' },
    { name: 'card', width: 1000, height: 650, position: 'centre' },
    { name: 'wide', width: 1800, height: 1000, position: 'centre' },
  ] },
  access: { read: () => true, create: staffOnly, update: staffOnly, delete: adminOnly },
  fields: [{ name: 'alt', type: 'text', required: true, maxLength: 160 }, { name: 'caption', type: 'textarea' }],
}
