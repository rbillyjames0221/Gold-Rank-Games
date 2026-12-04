import type { Access, FieldAccess } from 'payload'
type Person = { id?: string | number; collection?: string; role?: string } | null | undefined
export const isStaff = (value: unknown): boolean => {
  const user = value as Person
  return user?.collection === 'admins' && (user.role === 'admin' || user.role === 'editor')
}
export const isAdmin = (value: unknown): boolean => {
  const user = value as Person
  return user?.collection === 'admins' && user.role === 'admin'
}
export const staffOnly: Access = ({ req }) => isStaff(req.user)
export const adminOnly: Access = ({ req }) => isAdmin(req.user)
export const adminField: FieldAccess = ({ req }) => isAdmin(req.user)
export const publishedOrStaff: Access = ({ req }) => isStaff(req.user) ? true : { _status: { equals: 'published' } }
export const ownOrStaff: Access = ({ req }) => {
  if (isStaff(req.user)) return true
  if (req.user?.collection === 'members') return { id: { equals: req.user.id } }
  return false
}
export function slugify(text: string) {
  return text.toLowerCase().trim().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80)
}
