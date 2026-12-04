import type { CollectionConfig } from 'payload'
import { adminOnly, ownOrStaff } from '../access'
export const Members: CollectionConfig = {
  slug: 'members',
  labels: { singular: 'Gold Rank account', plural: 'Gold Rank accounts' },
  admin: { useAsTitle: 'email', group: 'Community', description: 'Players registered with Gold Rank Games; not CMS administrators.' },
  auth: { verify: true, maxLoginAttempts: 5, lockTime: 15 * 60 * 1000, tokenExpiration: 7 * 24 * 60 * 60 },
  access: {
    admin: () => false,
    create: adminOnly,
    read: ownOrStaff,
    update: ownOrStaff,
    delete: adminOnly,
  },
  fields: [
    { name: 'displayName', type: 'text', required: true, minLength: 2, maxLength: 50 },
    { name: 'joinedAt', type: 'date', defaultValue: () => new Date().toISOString(), admin: { readOnly: true }, access: { update: () => false } },
  ],
}
