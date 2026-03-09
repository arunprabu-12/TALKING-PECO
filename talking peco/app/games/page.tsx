'use client'

import { useState } from 'react'
import { AppWrapper } from '@/components/app-wrapper'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'

const games = [
  {
    id: 'memory',
    name: 'Memory Game',
    emoji: '🧠',
    description: 'Test your memory by matching pairs of cards',
    reward: '50 points',
    difficulty: 'Easy',
  },
  {
    id: 'reaction',
    name: 'Reaction Game',
    emoji: '⚡',
    description: 'Test your reflexes with quick reaction challenges',
    reward: '75 points',
    difficulty: 'Medium',
  },
  {
    id: 'puzzle',
    name: 'Puzzle Game',
    emoji: '🧩',
    description: 'Solve relaxing puzzles and unwind',
    reward: '60 points',
    difficulty: 'Medium',
  },
  {
    id: 'breathing',
    name: 'Breathing Exercise',
    emoji: '🌬️',
    description: 'Guided breathing exercise with Peco',
    reward: '30 points',
    difficulty: 'Easy',
  },
  {
    id: 'emotion',
    name: 'Emotion Match',
    emoji: '🎯',
    description: 'Match emotions to their descriptions',
    reward: '40 points',
    difficulty: 'Easy',
  },
  {
    id: 'mindfulness',
    name: 'Mindfulness Challenge',
    emoji: '🧘',
    description: 'Complete daily mindfulness tasks with Peco',
    reward: '100 points',
    difficulty: 'Hard',
  },
]

export default function GamesPage() {
  const [selectedGame, setSelectedGame] = useState<(typeof games)[0] | null>(null)
  const [playingGame, setPlayingGame] = useState<string | null>(null)

  const handlePlayGame = (gameId: string) => {
    setPlayingGame(gameId)
  }

  const handleCloseGame = () => {
    setPlayingGame(null)
    setSelectedGame(null)
  }

  return (
    <AppWrapper title="Games">
      <div className="space-y-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Mini Games Hub</h1>
          <p className="text-muted-foreground">Play games with Peco and earn reward points</p>
        </div>

        {/* Games Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {games.map((game) => (
            <Card
              key={game.id}
              className="p-6 cursor-pointer transition-all hover:shadow-lg hover:border-primary/50 group"
              onClick={() => setSelectedGame(game)}
            >
              <div className="flex flex-col h-full">
                <div className="text-5xl mb-3 transform group-hover:scale-110 transition-transform">
                  {game.emoji}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{game.name}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-grow">{game.description}</p>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Difficulty:</span>
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${
                      game.difficulty === 'Easy' ? 'bg-green-500/20 text-green-600' :
                      game.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-600' :
                      'bg-red-500/20 text-red-600'
                    }`}>
                      {game.difficulty}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Reward:</span>
                    <span className="text-xs font-bold text-accent">{game.reward}</span>
                  </div>
                </div>

                <Button className="w-full mt-4 bg-primary hover:bg-primary/90">
                  Play Now
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Game Details Dialog */}
        <Dialog open={!!selectedGame} onOpenChange={(open) => !open && setSelectedGame(null)}>
          {selectedGame && (
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3">
                  <span className="text-4xl">{selectedGame.emoji}</span>
                  {selectedGame.name}
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6 py-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Description</p>
                  <p className="text-foreground">{selectedGame.description}</p>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <p className="text-xs text-muted-foreground">Difficulty</p>
                    <p className="font-semibold text-primary">{selectedGame.difficulty}</p>
                  </div>
                  <div className="bg-accent/10 p-3 rounded-lg">
                    <p className="text-xs text-muted-foreground">Reward</p>
                    <p className="font-semibold text-accent">{selectedGame.reward}</p>
                  </div>
                  <div className="bg-secondary/10 p-3 rounded-lg">
                    <p className="text-xs text-muted-foreground">Duration</p>
                    <p className="font-semibold text-secondary">5-10 min</p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded">
                  💡 Peco tip: Play games regularly to unlock special rewards and Peco costumes!
                </p>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setSelectedGame(null)}
                  >
                    Cancel
                  </Button>
                  <Button
                    className="flex-1 bg-primary hover:bg-primary/90"
                    onClick={() => handlePlayGame(selectedGame.id)}
                  >
                    Start Game
                  </Button>
                </div>
              </div>
            </DialogContent>
          )}
        </Dialog>

        {/* Playing Game Dialog */}
        <Dialog open={!!playingGame} onOpenChange={(open) => !open && handleCloseGame()}>
          {playingGame && (
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>
                  {games.find((g) => g.id === playingGame)?.name}
                </DialogTitle>
              </DialogHeader>

              <div className="py-12 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg flex items-center justify-center min-h-64">
                <div className="text-center">
                  <p className="text-6xl mb-4">
                    {games.find((g) => g.id === playingGame)?.emoji}
                  </p>
                  <p className="text-lg text-muted-foreground mb-4">
                    Game is loading...
                  </p>
                  <p className="text-sm text-muted-foreground mb-6">
                    In a full implementation, the game would be rendered here
                  </p>
                  <Button onClick={handleCloseGame} variant="outline">
                    Exit Game
                  </Button>
                </div>
              </div>
            </DialogContent>
          )}
        </Dialog>
      </div>
    </AppWrapper>
  )
}
