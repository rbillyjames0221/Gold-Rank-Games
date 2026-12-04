'use client'
import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { AccountShell } from '@/components/AccountShell'
export default function ForgotPasswordPage(){
 const [busy,setBusy]=useState(false);const [sent,setSent]=useState(false);const [error,setError]=useState('')
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setBusy(true);setError('')
  const email=new FormData(e.currentTarget).get('email')
  try{
   const r=await fetch('/api/members/forgot-password',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email})})
   if(!r.ok)throw new Error('Password recovery is temporarily unavailable. Please try again later.')
   setSent(true)
  }catch(err){setError(err instanceof Error?err.message : 'Unable to request a password reset. Check your connection and try again.')}
  finally{setBusy(false)}
 }
 return <AccountShell><h1>Reset password.</h1><p className="auth-intro">Enter the email address associated with your Gold Rank Games account.</p>
  {sent?<div className="auth-note">If an account exists for that email address, we&apos;ve sent instructions to reset your password.</div>:
  <form className="styled-form" onSubmit={submit}><label>Email address<input required name="email" type="email" autoComplete="email" placeholder="you@example.com"/></label>{error&&<p role="alert" className="form-error">{error}</p>}<button disabled={busy} type="submit" className="button button-dark">{busy?'Sending...':'Send reset instructions'}<ArrowUpRight size={17}/></button></form>}
  <div className="auth-aux"><Link href="/account/login">Back to sign in</Link></div>
 </AccountShell>
}
