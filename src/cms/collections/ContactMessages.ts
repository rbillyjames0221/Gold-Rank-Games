import type { CollectionConfig } from 'payload'
import { adminOnly, staffOnly } from '../access'
export const ContactMessages: CollectionConfig = {
  slug: 'contact-messages', labels: { singular: 'Inquiry', plural: 'Contact inquiries' },
  admin: { useAsTitle: 'subject', group: 'Administration', defaultColumns: ['subject','name','createdAt'] },
  access: { read: staffOnly, create: staffOnly, update: staffOnly, delete: adminOnly },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'subject', type: 'text', required: true },
    { name: 'message', type: 'textarea', required: true },
    { name: 'state', type: 'select', defaultValue: 'new', options: [{ label: 'New', value: 'new' }, { label: 'In progress', value: 'in-progress' }, { label: 'Resolved', value: 'resolved' }] },
  ],
}
