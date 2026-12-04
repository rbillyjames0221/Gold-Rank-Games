import { describe, expect, it } from 'vitest'
import { isAdmin, isStaff, slugify } from '../../src/cms/access'

describe('Gold Rank staff access boundary',()=>{
 it('does not grant CMS access to public players',()=>{
  expect(isStaff({collection:'members',role:'admin'})).toBe(false)
  expect(isAdmin({collection:'members',role:'admin'})).toBe(false)
  expect(isStaff({collection:'admins',role:'editor'})).toBe(true)
  expect(isAdmin({collection:'admins',role:'editor'})).toBe(false)
  expect(isAdmin({collection:'admins',role:'admin'})).toBe(true)
  expect(isStaff(undefined)).toBe(false)
 })
})
describe('Public slugs',()=>{
 it('normalizes and trims titles',()=>{
  expect(slugify(' PRIME Online — Official! ')).toBe('prime-online-official')
  expect(slugify('     ')).toBe('')
 })
})
