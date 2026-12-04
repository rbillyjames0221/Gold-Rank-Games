import type { CollectionConfig } from 'payload'
import { adminField, adminOnly, isStaff } from '../access'
export const Admins: CollectionConfig = {
  slug: 'admins',
  labels: { singular: 'Team member', plural: 'Team members' },
  admin: { useAsTitle: 'email', group: 'Administration', description: 'Only trusted Gold Rank Games staff may access the CMS.' },
  auth: { maxLoginAttempts: 5, lockTime: 15 * 60 * 1000, tokenExpiration: 8 * 60 * 60 },
  access: {
    admin: ({ req }) => isStaff(req.user),
    create: adminOnly,
    read: ({ req }) => isStaff(req.user) ? (req.user?.role === 'admin' ? true : { id: { equals: req.user?.id } }) : false,
    update: adminOnly,
    delete: adminOnly,
  },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 100 },
    { name: 'role', type: 'select', required: true, defaultValue: 'editor',
      options: [{ label: 'Administrator', value: 'admin' }, { label: 'Content editor', value: 'editor' }],
      saveToJWT: true, access: { create: adminField, update: adminField },
    },
  ],
}
