import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
export const Input=forwardRef<HTMLInputElement,InputHTMLAttributes<HTMLInputElement>>(function Input({className,...props},ref){
 return <input {...props} ref={ref} className={cn('w-full min-h-12 rounded border border-neutral-300 bg-neutral-50 px-4 py-3 text-neutral-900 outline-none focus-visible:ring-2 focus-visible:ring-amber-500',className)}/>
})
