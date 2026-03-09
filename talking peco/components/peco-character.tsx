'use client'

import { useState, useEffect } from 'react'
import { Heart, Sparkles } from 'lucide-react'
import Link from 'next/link'

interface PecoCharacterProps {
  showInteractionButtons?: boolean
  onInteraction?: (action: string) => void
}

export function PecoCharacter({ showInteractionButtons = false, onInteraction }: PecoCharacterProps) {
  const [isBlinking, setIsBlinking] = useState(false)
  const [hasHeart, setHasHeart] = useState(false)
  const [isWaving, setIsWaving] = useState(false)
  const [hoveredEmoji, setHoveredEmoji] = useState<string | null>(null)

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true)
      setTimeout(() => setIsBlinking(false), 150)
    }, 3000)

    return () => clearInterval(blinkInterval)
  }, [])

  const toggleHeart = () => {
    setHasHeart(true)
    setIsWaving(true)
    setTimeout(() => {
      setHasHeart(false)
      setIsWaving(false)
    }, 1000)
    onInteraction?.('clicked')
  }

  const interactionButtons = [
    { emoji: '💬', label: 'Chat with Peco', action: 'chat', href: '/chat' },
    { emoji: '🎮', label: 'Play Games', action: 'games', href: '/games' },
    { emoji: '😊', label: 'Mood Check', action: 'mood' },
    { emoji: '🌿', label: 'Relax Activity', action: 'relax' },
    { emoji: '🎁', label: 'Rewards', action: 'rewards' },
  ]

  return (
    <div className="flex flex-col items-center justify-center py-8">
      <div 
        className={`relative w-40 h-52 cursor-pointer transition-all ${
          isWaving ? 'animate-bounce' : 'hover:scale-105'
        }`}
        onClick={toggleHeart}
      >
        {/* Head */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-gradient-to-b from-primary to-primary/80 rounded-full shadow-lg">
          {/* Left Eye */}
          <div className="absolute top-7 left-5 w-4 h-4 bg-white rounded-full">
            <div className={cn(
              'w-2 h-2 bg-foreground rounded-full transition-all',
              isBlinking ? 'h-0.5' : 'h-2'
            )} />
          </div>
          
          {/* Right Eye */}
          <div className="absolute top-7 right-5 w-4 h-4 bg-white rounded-full">
            <div className={cn(
              'w-2 h-2 bg-foreground rounded-full transition-all',
              isBlinking ? 'h-0.5' : 'h-2'
            )} />
          </div>

          {/* Mouth */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-8 h-4 border-2 border-white rounded-b-full" />

          {/* Ears */}
          <div className="absolute -top-2 -left-4 w-5 h-7 bg-primary/60 rounded-full border-2 border-primary" />
          <div className="absolute -top-2 -right-4 w-5 h-7 bg-primary/60 rounded-full border-2 border-primary" />
        </div>

        {/* Body */}
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-16 h-20 bg-gradient-to-b from-primary/70 to-primary/50 rounded-xl shadow-lg" />

        {/* Arms */}
        <div className={cn(
          'absolute top-20 left-0 w-10 h-4 bg-primary/60 rounded-full transition-transform',
          isWaving ? 'origin-right rotate-45' : ''
        )} />
        <div className="absolute top-20 right-0 w-10 h-4 bg-primary/60 rounded-full" />

        {/* Heart Animation */}
        {hasHeart && (
          <div className="absolute -top-8 right-0 animate-bounce">
            <Heart className="w-8 h-8 fill-red-400 text-red-400" />
          </div>
        )}

        {/* Sparkle Effect */}
        <div className="absolute -top-4 -left-4 animate-pulse">
          <Sparkles className="w-6 h-6 text-secondary" />
        </div>
      </div>

      {/* Interaction Message */}
      {isWaving && (
        <p className="mt-4 text-center text-lg font-semibold text-primary animate-fade-in">
          Hi! What would you like to do today?
        </p>
      )}

      {/* Interactive Emoji Buttons */}
      {showInteractionButtons && (
        <div className="mt-12 flex flex-wrap justify-center gap-4 max-w-2xl">
          {interactionButtons.map((btn) => (
            <div key={btn.action} className="relative group">
              {btn.href ? (
                <Link href={btn.href}>
                  <div className="flex flex-col items-center gap-2 cursor-pointer transform transition-all hover:scale-125 duration-300">
                    <div className="text-4xl hover:animate-bounce">{btn.emoji}</div>
                    <span className="text-xs text-muted-foreground group-hover:text-primary font-medium whitespace-nowrap">
                      {btn.label}
                    </span>
                  </div>
                </Link>
              ) : (
                <div
                  onClick={() => onInteraction?.(btn.action)}
                  className="flex flex-col items-center gap-2 cursor-pointer transform transition-all hover:scale-125 duration-300"
                >
                  <div className="text-4xl hover:animate-bounce">{btn.emoji}</div>
                  <span className="text-xs text-muted-foreground group-hover:text-primary font-medium whitespace-nowrap">
                    {btn.label}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <p className="mt-8 text-center text-sm text-muted-foreground">
        {showInteractionButtons ? 'Click an emoji to explore' : 'Click Peco to send love'}
      </p>
    </div>
  )
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ')
}
