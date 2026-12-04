import type { GlobalConfig } from 'payload'
import { staffOnly } from '../access'
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings', label: 'Site settings',
  admin: { group: 'Settings' },
  access: { read: () => true, update: staffOnly },
  fields: [
    { name: 'tagline', type: 'text', defaultValue: 'Worlds worth playing.' },
    { name: 'studioDescription', type: 'textarea', defaultValue: 'Gold Rank Games creates memorable interactive experiences.' },
    { name: 'contactEmail', type: 'email' },
    { name: 'discordURL', type: 'text' },
    { name: 'youtubeURL', type: 'text' },
    { name: 'facebookURL', type: 'text' },
    { name: 'instagramURL', type: 'text' },
    { name: 'xURL', type: 'text' },
  ],
}
