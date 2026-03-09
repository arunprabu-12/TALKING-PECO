'use client'

import { useState } from 'react'
import { AppWrapper } from '@/components/app-wrapper'
import { PecoCharacter } from '@/components/peco-character'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Zap, Gift } from 'lucide-react'

export default function Dashboard() {
  const [openDialog, setOpenDialog] = useState<string | null>(null)

  const handlePecoInteraction = (action: string) => {
    setOpenDialog(action)
  }

  return (
    <AppWrapper title="Dashboard">
      <div className="space-y-8">
        {/* Main Peco Interaction Hub */}
        <section className="flex flex-col items-center">
          <Card className="w-full border-2 border-primary/20 p-8 md:p-12 bg-gradient-to-br from-primary/5 to-secondary/5">
            <h1 className="text-3xl font-bold text-center mb-2 text-foreground">Welcome to Talking Peco</h1>
            <p className="text-center text-muted-foreground mb-8">Your emotional companion is here to support you</p>
            <PecoCharacter showInteractionButtons={true} onInteraction={handlePecoInteraction} />
          </Card>
        </section>

        {/* Quick Stats */}
        <section className="grid md:grid-cols-3 gap-4">
          <Card className="p-6 bg-gradient-to-br from-primary/10 to-transparent">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Status</p>
                <p className="text-2xl font-bold text-primary">Online</p>
              </div>
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-secondary/10 to-transparent">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Empathy Level</p>
                <p className="text-2xl font-bold text-secondary">95%</p>
              </div>
              <Zap className="w-8 h-8 text-secondary/40" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-accent/10 to-transparent">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Today's Bonus</p>
                <p className="text-2xl font-bold text-accent">5 pts</p>
              </div>
              <Gift className="w-8 h-8 text-accent/40" />
            </div>
          </Card>
        </section>

        {/* Reward Points Highlight */}
        <section>
          <Card className="p-6 bg-gradient-to-r from-accent/20 via-secondary/20 to-primary/20 border-accent/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Total Reward Points</p>
                <p className="text-4xl font-bold text-accent">2,450</p>
                <p className="text-sm text-muted-foreground mt-2">250 points until next tier unlock</p>
              </div>
              <div className="text-right">
                <Button className="bg-accent hover:bg-accent/90">View Rewards</Button>
              </div>
            </div>
          </Card>
        </section>

        {/* Mood Check Dialog */}
        <Dialog open={openDialog === 'mood'} onOpenChange={(open) => !open && setOpenDialog(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>How are you feeling today?</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-5 gap-4 py-6">
              {['😢', '😕', '😐', '😊', '😄'].map((emoji) => (
                <button
                  key={emoji}
                  className="text-4xl hover:scale-125 transition-transform"
                  onClick={() => setOpenDialog(null)}
                >
                  {emoji}
                </button>
              ))}
            </div>
            <p className="text-sm text-center text-muted-foreground">
              Peco remembers your mood to provide better support
            </p>
          </DialogContent>
        </Dialog>

        {/* Relax Activity Dialog */}
        <Dialog open={openDialog === 'relax'} onOpenChange={(open) => !open && setOpenDialog(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Relax with Peco</DialogTitle>
            </DialogHeader>
            <div className="space-y-3 py-6">
              <Card className="p-4 cursor-pointer hover:bg-primary/5">
                <p className="font-semibold text-foreground mb-2">Breathing Exercise</p>
                <p className="text-sm text-muted-foreground">3-5 minutes of guided breathing</p>
              </Card>
              <Card className="p-4 cursor-pointer hover:bg-primary/5">
                <p className="font-semibold text-foreground mb-2">Meditation</p>
                <p className="text-sm text-muted-foreground">Calm your mind and reduce stress</p>
              </Card>
              <Card className="p-4 cursor-pointer hover:bg-primary/5">
                <p className="font-semibold text-foreground mb-2">Gentle Stretching</p>
                <p className="text-sm text-muted-foreground">Release physical tension</p>
              </Card>
            </div>
          </DialogContent>
        </Dialog>

        {/* Rewards Dialog */}
        <Dialog open={openDialog === 'rewards'} onOpenChange={(open) => !open && setOpenDialog(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>View Your Rewards</DialogTitle>
            </DialogHeader>
            <div className="space-y-3 py-6">
              <div className="flex items-center gap-3 p-3 bg-accent/10 rounded-lg">
                <span className="text-3xl">🎁</span>
                <div>
                  <p className="font-semibold text-foreground">Premium Chat Feature</p>
                  <p className="text-xs text-muted-foreground">Unlock unlimited daily chats</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-secondary/10 rounded-lg">
                <span className="text-3xl">👕</span>
                <div>
                  <p className="font-semibold text-foreground">Peco Costume Pack</p>
                  <p className="text-xs text-muted-foreground">5 exclusive outfits</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-primary/10 rounded-lg">
                <span className="text-3xl">🎯</span>
                <div>
                  <p className="font-semibold text-foreground">Exclusive Games</p>
                  <p className="text-xs text-muted-foreground">Access premium mini games</p>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AppWrapper>
  )
}
