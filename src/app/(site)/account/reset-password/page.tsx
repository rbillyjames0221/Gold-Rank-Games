'use client'
import Link from 'next/link'
import { useEffect, useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { AccountShell } from '@/components/AccountShell'
export default function ResetPasswordPage(){
 const [token,setToken]=useState('');const [busy,setBusy]=useState(false);const [done,setDone]=useState(false);const [error,setError]=useState('')
 useEffect(()=>{setToken(new URLSearchParams(window.location.search).get('token')||'')},[])
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setError('')
  const form=new FormData(e.currentTarget)
  const password=String(form.get('password')||'')
  if(password!==form.get('confirm')){setError('Passwords do not match.');return}
  if(password.length<12){setError('Use a password of at least 12 characters.');return}
  setBusy(true)
  try{
   const r=await fetch('/api/members/reset-password',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,password})})
   if(!r.ok)throw new Error('This reset link is invalid or has expired.')
   setDone(true)
  }catch(err){setError(err instanceof Error?err.message:'Unable to reset password.')}finally{setBusy(false)}
 }
 return <AccountShell><h1>Choose a new password.</h1>
 {done?<><p className="auth-intro">Your password has been updated.</p><Link href="/account/login" className="button button-dark">Sign in <ArrowUpRight size={17}/></Link></>:
 <form className="styled-form" onSubmit={submit}><p className="auth-intro">Your new password must be at least 12 characters.</p><label>New password<input name="password" type="password" required minLength={12} maxLength={128} autoComplete="new-password"/></label><label>Confirm password<input name="confirm" type="password" required minLength={12} maxLength={128} autoComplete="new-password"/></label>{error&&<p role="alert" className="form-error">{error}</p>}<button className="button button-dark" type="submit" disabled={!token||busy}>{busy?'Updating...':'Update password'}<ArrowUpRight size={17}/></button></form>}
 </AccountShell>
}
