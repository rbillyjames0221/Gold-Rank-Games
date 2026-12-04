import type { GlobalConfig } from 'payload'
import { staffOnly } from '../access'
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings', label: 'Site settings',
  admin: { group: 'Settings' },
  access: { read: () => true, update: staffOnly },
  fields: [
    { name: 'homepage', type: 'group', label: 'Homepage hero', fields: [
      { name: 'intro', type: 'text', defaultValue: 'Gold Rank Games · Independent Studio' },
      { name: 'line1', type: 'text', defaultValue: 'WORLDS' },
      { name: 'line2', type: 'text', defaultValue: 'WORTH' },
      { name: 'line3', type: 'text', defaultValue: 'PLAYING.' },
      { name: 'description', type: 'textarea', defaultValue: 'Big ideas. Memorable worlds. Experiences that stay with you long after the screen goes dark.' },
    ] },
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
