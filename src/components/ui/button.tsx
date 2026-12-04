import { Slot } from '@radix-ui/react-slot'
import { type ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'
type Variant='primary'|'secondary'|'gold'|'ghost'
type Props=ButtonHTMLAttributes<HTMLButtonElement>&{variant?:Variant;asChild?:boolean}
export const Button=forwardRef<HTMLButtonElement,Props>(function Button({asChild=false,variant='primary',className,...props},ref){
  const Comp=asChild?Slot:'button'
  return <Comp ref={ref} className={cn(variant==='primary'?'button button-dark':variant==='secondary'?'button button-outline-dark':variant==='gold'?'button button-gold':'text-link',className)} {...props}/>
})
