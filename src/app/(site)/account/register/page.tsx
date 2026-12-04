'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { AccountShell } from '@/components/AccountShell'
export default function RegisterPage(){
 const router=useRouter()
 const [busy,setBusy]=useState(false)
 const [error,setError]=useState('')
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();setError('')
  const data=Object.fromEntries(new FormData(event.currentTarget).entries())
  if(data.password!==data.confirm){setError('Passwords do not match.');return}
  if(String(data.password).length<12){setError('Use a password with at least 12 characters.');return}
  setBusy(true)
  try{
   const res=await fetch('/api/account/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({displayName:data.displayName,email:data.email,password:data.password,website:data.website})})
   const response=await res.json().catch(()=>({}))
   if(!res.ok)throw new Error(response.error||'Unable to create your account.')
   router.push('/account/check-email')
  }catch(err){setError(err instanceof Error?err.message:'Unable to register.');setBusy(false)}
 }
 return <AccountShell><h1>Join Gold Rank.</h1><p className="auth-intro">Create your Gold Rank Games ID to stay connected with our worlds.</p>
  <form className="styled-form" onSubmit={submit}>
   <label>Display name<input name="displayName" type="text" autoComplete="nickname" minLength={2} maxLength={50} required placeholder="How should we call you?"/></label>
   <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></label>
   <label>Password<input name="password" type="password" autoComplete="new-password" required minLength={12} maxLength={128} placeholder="At least 12 characters"/></label>
   <label>Confirm password<input name="confirm" type="password" autoComplete="new-password" required minLength={12} maxLength={128} placeholder="Repeat your password"/></label>
   <div className="honey-field" aria-hidden="true"><label>Website<input name="website" autoComplete="off" tabIndex={-1}/></label></div>
   <p className="form-helper">By registering, you agree to our <Link href="/terms">terms</Link> and acknowledge our <Link href="/privacy">privacy policy</Link>. Verify your email address to activate your account.</p>
   {error&&<p role="alert" className="form-error">{error}</p>}
   <button className="button button-dark" type="submit" disabled={busy}>{busy?'Creating account...':'Create Gold Rank ID'}<ArrowUpRight size={17}/></button>
  </form>
  <div className="auth-aux"><span>Already registered? <Link href="/account/login">Sign in</Link></span></div>
 </AccountShell>
}
