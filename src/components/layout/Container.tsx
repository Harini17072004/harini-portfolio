import type { PropsWithChildren } from 'react'

type Props = PropsWithChildren<{ className?: string; id?: string }>

export function Container({ children, className = '', id }: Props) {
  return (
    <div id={id} className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  )
}
