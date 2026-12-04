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
    { name: 'missionVision', type: 'group', label: 'Studio mission & vision', admin: { description: 'These public-facing statements start as proposed copy. Update them to approved studio language.' }, fields: [
      { name: 'mission', type: 'textarea', required: true, defaultValue: 'To make games with purpose—original experiences built with care, where curiosity is rewarded and every interaction matters.' },
      { name: 'vision', type: 'textarea', required: true, defaultValue: 'A library of unforgettable worlds that players choose to return to, and stories they carry with them beyond the screen.' },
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
