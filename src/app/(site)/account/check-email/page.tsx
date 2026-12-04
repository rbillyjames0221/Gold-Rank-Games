import Link from 'next/link'
import { MailCheck, ArrowUpRight } from 'lucide-react'
import { AccountShell } from '@/components/AccountShell'
export default function CheckEmailPage(){return <AccountShell><MailCheck color="#bb8b25" size={39}/><h1>One more step.</h1><p className="auth-intro">If your registration was successful, we sent a verification link to your email. Follow that link to activate your Gold Rank Games ID.</p><p className="auth-note">Can&apos;t see it? Check your spam folder. Verification links may take a moment to arrive.</p><Link href="/account/login" className="button button-dark">Go to sign in <ArrowUpRight size={17}/></Link></AccountShell>}
