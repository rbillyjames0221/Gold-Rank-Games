import { test, expect } from '@playwright/test'

test('new home is game-first and clearly presents mission, vision and news',async({page})=>{
 await page.goto('/')
 await expect(page.getByRole('heading',{level:1,name:/We build worlds worth remembering/i})).toBeVisible()
 await expect(page.getByRole('heading',{name:/Games from our world/i})).toBeVisible()
 await expect(page.getByText('OUR MISSION')).toBeVisible()
 await expect(page.getByText('OUR VISION')).toBeVisible()
 await expect(page.getByRole('heading',{name:/Latest news/i})).toBeVisible()
 await page.screenshot({path:'test-results/studio-home-'+(test.info().project.name.includes('mobile')?'mobile':'desktop')+'.png',fullPage:true,animations:'disabled'})
})
test('games, about mission and vision, newsroom and account routes render',async({page})=>{
 for(const [path,heading] of [['/games',/Every game/i],['/about',/The people behind/i],['/news',/From our studio/i],['/account/register',/Join Gold Rank/i]] as const){
  await page.goto(path)
  await expect(page.getByRole('heading',{level:1,name:heading})).toBeVisible()
 }
 await page.goto('/about')
 await expect(page.getByText('OUR MISSION')).toBeVisible()
 await expect(page.getByText('OUR VISION')).toBeVisible()
})
test('responsive navigation opens and changes pages',async({page,isMobile})=>{
 await page.goto('/')
 if(isMobile){
  const button=page.locator('button.menu-toggle')
  await expect(button).toBeVisible()
  await expect(button).toHaveAttribute('data-hydrated','true',{timeout:15000})
  await button.click()
  await expect(button).toHaveAttribute('aria-expanded','true')
  const nav=page.getByRole('navigation',{name:'Mobile navigation'})
  await expect(nav).toBeVisible()
  await nav.getByRole('link',{name:/Our Studio/i}).click()
 }else{
  await page.getByRole('navigation',{name:'Primary navigation'}).getByRole('link',{name:'Our Studio'}).click()
 }
 await expect(page.getByRole('heading',{level:1,name:/The people behind/i})).toBeVisible()
})
test('no horizontal overflow on narrow screens',async({page})=>{
 await page.setViewportSize({width:320,height:740})
 for(const path of ['/','/games','/about','/news','/account/register']){
  await page.goto(path)
  const metrics=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}))
  expect(metrics.scroll,'horizontal overflow on '+path).toBeLessThanOrEqual(metrics.viewport+1)
 }
})
