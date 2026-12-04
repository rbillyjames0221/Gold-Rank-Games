'use client'
import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
export function ContactForm(){
 const [state,setState]=useState<'idle'|'busy'|'success'|'error'>('idle')
 const [message,setMessage]=useState('')
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setState('busy');setMessage('')
  const form=e.currentTarget
  const data=Object.fromEntries(new FormData(form).entries())
  try{
   const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
   const result=await res.json()
   if(!res.ok)throw new Error(result.error||'Unable to send.')
   setState('success');form.reset()
  }catch(err){setMessage(err instanceof Error?err.message:'Unable to send.');setState('error')}
 }
 if(state==='success')return <div className="form-success"><Check size={32}/><h3>Message received.</h3><p>Thanks for reaching out. Your inquiry has been recorded.</p><button type="button" className="text-link" onClick={()=>setState('idle')}>Send another message →</button></div>
 return <form className="styled-form contact-form" onSubmit={submit}>
  <label>Your name <input name="name" type="text" placeholder="Name" required minLength={2} maxLength={100} autoComplete="name"/></label>
  <label>Email address <input name="email" type="email" placeholder="you@example.com" required autoComplete="email"/></label>
  <label>Subject <input name="subject" type="text" placeholder="What's on your mind?" required minLength={3} maxLength={150}/></label>
  <label>Your message <textarea name="message" placeholder="Tell us a little about your inquiry..." rows={6} minLength={20} maxLength={5000} required/></label>
  <div className="honey-field" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
  <p className="form-helper">We&apos;ll use your details only to respond to your inquiry. See our <a href="/privacy">privacy policy</a>.</p>
  {state==='error'&&<p role="alert" className="form-error">{message}</p>}
  <button className="button button-dark" type="submit" disabled={state==='busy'}>{state==='busy'?'Sending...':'Send inquiry'}<ArrowUpRight size={18}/></button>
 </form>
}
