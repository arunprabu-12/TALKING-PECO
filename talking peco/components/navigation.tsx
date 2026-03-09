'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, BarChart3, Users, Heart, User, MessageCircle, Gamepad2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Navigation() {
  const pathname = usePathname()

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: Home },
    { href: '/chat', label: 'Chat', icon: MessageCircle },
    { href: '/games', label: 'Games', icon: Gamepad2 },
    { href: '/reports', label: 'Reports', icon: BarChart3 },
    { href: '/community', label: 'Community', icon: Users },
    { href: '/counsellor', label: 'Counsellor', icon: Heart },
    { href: '/profile', label: 'Profile', icon: User },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 md:fixed md:bottom-auto md:top-0 md:border-b md:border-t-0">
      <div className="flex h-16 items-center justify-around md:justify-start md:px-6 md:gap-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col md:flex-row items-center gap-1 md:gap-2 px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors',
                isActive
                  ? 'text-primary bg-primary/10'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              )}
            >
              <Icon className="w-5 h-5 md:w-4 md:h-4" />
              <span className="hidden md:inline">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
