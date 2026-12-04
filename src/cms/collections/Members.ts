import type { CollectionConfig } from 'payload'
import { adminOnly, ownOrStaff, isStaff } from '../access'
export const Members: CollectionConfig = {
  slug: 'members',
  labels: { singular: 'Gold Rank account', plural: 'Gold Rank accounts' },
  admin: { useAsTitle: 'email', group: 'Community', description: 'Players registered with Gold Rank Games; not CMS administrators.' },
  auth: {
    verify: {
      generateEmailSubject: () => 'Verify your Gold Rank Games account',
      generateEmailHTML: ({ token }) => {
        const origin = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL ? 'https://' + process.env.VERCEL_URL : 'http://localhost:3000')
        const url = new URL('/account/verify', origin)
        url.searchParams.set('token', token)
        return `<html><body style="font-family:Arial,sans-serif;background:#f7f7f5;padding:32px"><div style="max-width:520px;margin:auto;background:#fff;padding:32px;border-top:5px solid #d6a127"><h1 style="margin:0 0 16px;font-size:27px;color:#161616">Welcome to Gold Rank Games.</h1><p style="line-height:1.65;color:#555">Verify your email address to activate your Gold Rank ID.</p><p style="margin:30px 0"><a href="${url.toString()}" style="background:#151515;color:#fff;padding:15px 23px;text-decoration:none;font-weight:bold;display:inline-block">Verify my email</a></p><p style="font-size:12px;color:#777">If you did not register, you may ignore this email.</p></div></body></html>`
      },
    },
    forgotPassword: {
      expiration: 60 * 60 * 1000,
      minRequestInterval: 60 * 1000,
      generateEmailSubject: () => 'Reset your Gold Rank Games password',
      generateEmailHTML: (args) => {
        const token = args?.token || ''
        const origin = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL ? 'https://' + process.env.VERCEL_URL : 'http://localhost:3000')
        const url = new URL('/account/reset-password', origin)
        url.searchParams.set('token', token)
        return `<html><body style="font-family:Arial,sans-serif;background:#f7f7f5;padding:32px"><div style="max-width:520px;margin:auto;background:#fff;padding:32px;border-top:5px solid #d6a127"><h1 style="font-size:27px;color:#161616">Gold Rank Games password reset.</h1><p style="line-height:1.65;color:#555">Use the button below to choose a new password. This link expires in one hour.</p><p style="margin:30px 0"><a href="${url.toString()}" style="background:#151515;color:#fff;padding:15px 23px;text-decoration:none;font-weight:bold;display:inline-block">Reset password</a></p><p style="font-size:12px;color:#777">If you didn't request this, you may ignore this email.</p></div></body></html>`
      },
    },
    maxLoginAttempts: 5, lockTime: 15 * 60 * 1000, tokenExpiration: 7 * 24 * 60 * 60,
  },
  access: {
    admin: ({ req }) => isStaff(req.user),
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
