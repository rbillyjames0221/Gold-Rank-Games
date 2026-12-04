'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { AccountShell } from '@/components/AccountShell'
type Member={id:string|number;email:string;displayName:string;createdAt:string}
export default function AccountPage(){
 const router=useRouter()
 const [member,setMember]=useState<Member|null>(null)
 const [loading,setLoading]=useState(true)
 const [error,setError]=useState('')
 useEffect(()=>{
  let live=true
  fetch('/api/members/me',{credentials:'same-origin',cache:'no-store'}).then(r=>r.ok?r.json():null).then(data=>{if(live)setMember(data?.user?.id && data?.user?.email ? data.user : null)}).catch(()=>{if(live)setError('Unable to load account details.')}).finally(()=>{if(live)setLoading(false)})
  return ()=>{live=false}
 },[])
 async function logout(){
  await fetch('/api/members/logout',{method:'POST',credentials:'same-origin'}).catch(()=>{})
  router.push('/account/login');router.refresh()
 }
 return <AccountShell>{loading?<div role="status" className="spinner" aria-label="Loading account"/>:member?<>
  <p className="section-index">YOUR GOLD RANK ID</p><h1>Hello, {member.displayName}.</h1><p className="auth-intro">This is your home with Gold Rank Games.</p>
  <dl className="auth-profile"><dt>Display name</dt><dd>{member.displayName}</dd><dt>Email address</dt><dd>{member.email}</dd><dt>Account created</dt><dd>{member.createdAt?new Date(member.createdAt).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}):'—'}</dd></dl>
  <div className="auth-aux"><Link href="/games">Explore games <ArrowUpRight size={15}/></Link><button type="button" className="text-link" onClick={logout}>Sign out →</button></div>
 </>:<><h1>Your Gold Rank ID.</h1><p className="auth-intro">{error||'Sign in or register to access your Gold Rank Games account.'}</p><div className="hero-buttons"><Link className="button button-dark" href="/account/login">Sign in <ArrowUpRight size={17}/></Link><Link href="/account/register" className="text-link">Create an account →</Link></div></>}
 </AccountShell>
}
