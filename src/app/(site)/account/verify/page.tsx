'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react'
import { AccountShell } from '@/components/AccountShell'
export default function VerifyPage(){
 const [state,setState]=useState<'verifying'|'verified'|'failed'>('verifying')
 const didStart=useRef(false)
 useEffect(()=>{
  if(didStart.current)return
  didStart.current=true
  const token=new URLSearchParams(window.location.search).get('token')
  if(!token||token.length>1024){queueMicrotask(()=>setState('failed'));return}
  fetch('/api/members/verify/'+encodeURIComponent(token),{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'})
    .then(r=>setState(r.ok?'verified':'failed'))
    .catch(()=>setState('failed'))
 },[])
 return <AccountShell><h1>{state==='verifying'?'Verifying account…':state==='verified'?'Welcome aboard.':'Verification failed.'}</h1>
 {state==='verifying'?<><div role="status" className="spinner" aria-label="Verifying email"/><p className="auth-intro">Confirming your Gold Rank Games email address.</p></>:state==='verified'?<><CheckCircle2 size={35} color="#7c9c4c"/><p className="auth-intro">Your email is verified. Your Gold Rank Games account is ready for sign-in.</p><Link className="button button-dark" href="/account/login">Sign in <ArrowUpRight size={17}/></Link></>:<><AlertCircle size={35} color="#c85b48"/><p className="auth-intro">This verification link is invalid or has expired. Contact Gold Rank Games if you still need help.</p><Link className="button button-dark" href="/contact">Contact support <ArrowUpRight size={17}/></Link></>}
 </AccountShell>
}
