'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { AccountShell } from '@/components/AccountShell'
export default function LoginPage(){
 const router=useRouter()
 const [busy,setBusy]=useState(false)
 const [error,setError]=useState('')
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();setBusy(true);setError('')
  const data=Object.fromEntries(new FormData(event.currentTarget).entries())
  try{
   const res=await fetch('/api/members/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:data.email,password:data.password}),credentials:'same-origin'})
   if(!res.ok){const info=await res.json().catch(()=>null);throw new Error(info?.errors?.[0]?.message||info?.message||'Unable to sign in. Check your email and password.')}
   router.push('/account');router.refresh()
  }catch(err){setError(err instanceof Error?err.message:'Unable to sign in.');setBusy(false)}
 }
 return <AccountShell><h1>Sign in to Gold Rank.</h1><p className="auth-intro">Sign in to your Gold Rank Games account.</p>
  <form className="styled-form" onSubmit={submit}>
   <label>Email address<input required type="email" name="email" autoComplete="email" placeholder="you@example.com"/></label>
   <label>Password<input required type="password" name="password" autoComplete="current-password" placeholder="Enter your password"/></label>
   {error&&<p role="alert" className="form-error">{error}</p>}
   <button type="submit" disabled={busy} className="button button-dark">{busy?'Signing in...':'Sign in'}<ArrowUpRight size={17}/></button>
  </form>
  <div className="auth-aux"><span>New to Gold Rank? <Link href="/account/register">Create an account</Link></span><Link href="/account/forgot-password">Forgot password?</Link></div>
 </AccountShell>
}
