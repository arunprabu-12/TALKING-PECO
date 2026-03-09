'use client'

import { Navigation } from './navigation'
import { Header } from './header'

export function AppWrapper({ 
  children, 
  title = 'Talking Peco' 
}: { 
  children: React.ReactNode
  title?: string 
}) {
  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0 md:pt-16">
      <Header title={title} />
      <main className="mx-auto max-w-7xl px-4 md:px-6 py-6">
        {children}
      </main>
      <Navigation />
    </div>
  )
}
