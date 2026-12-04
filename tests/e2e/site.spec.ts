import { test, expect } from '@playwright/test'
test('homepage shows brand and game exploration',async({page})=>{
 await page.goto('/')
 await expect(page.getByRole('heading',{name:/worlds.*worth.*playing/i})).toBeVisible()
 await expect(page.getByRole('link',{name:/explore our games/i})).toBeVisible()
 await expect(page).toHaveTitle(/Gold Rank Games/)
 await page.screenshot({path: 'test-results/home-'+ (test.info().project.name.includes('mobile')?'mobile':'desktop') + '.png',fullPage:true,animations:'disabled'})
})
test('game portfolio, contact and account routes render',async({page})=>{
 for(const [path,title] of [['/games','Games worth discovering.'],['/contact',"Let's start a conversation."],['/account/register','Join Gold Rank.']] as const){
  await page.goto(path);await expect(page.getByRole('heading',{name:title,exact:true})).toBeVisible()
 }
})
test('primary navigation works on supported viewports',async({page,isMobile})=>{
 await page.goto('/')
 if(isMobile){
  const button=page.getByRole('button',{name:'Open menu'})
  await expect(button).toHaveAttribute('data-hydrated','true',{timeout:15000})
  await button.click()
  await expect(button).toHaveAttribute('aria-expanded','true')
  await expect(page.getByRole('navigation',{name:'Mobile navigation'})).toBeVisible()
  await page.getByRole('navigation',{name:'Mobile navigation'}).getByRole('link',{name:/Studio/i}).click()
 }else{
  await page.getByRole('navigation',{name:'Primary navigation'}).getByRole('link',{name:'Studio'}).click()
 }
 await expect(page.getByRole('heading',{name:'Building with imagination.'})).toBeVisible()
})
