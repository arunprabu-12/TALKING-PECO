'use client'

import { useState } from 'react'
import { AppWrapper } from '@/components/app-wrapper'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Gift, Trophy, Star, Zap, Settings, LogOut } from 'lucide-react'

interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlockedAt?: Date
  locked: boolean
}

interface Costume {
  id: string
  name: string
  theme: string
  preview: string
  locked: boolean
  cost?: number
}

const achievements: Achievement[] = [
  {
    id: '1',
    title: 'First Steps',
    description: 'Complete your first chat with Peco',
    icon: '👣',
    unlockedAt: new Date('2024-01-15'),
    locked: false,
  },
  {
    id: '2',
    title: 'Week Warrior',
    description: 'Maintain a 7-day streak',
    icon: '⚔️',
    unlockedAt: new Date('2024-01-22'),
    locked: false,
  },
  {
    id: '3',
    title: 'Mood Master',
    description: 'Track mood for 30 consecutive days',
    icon: '🎯',
    unlockedAt: new Date('2024-02-14'),
    locked: false,
  },
  {
    id: '4',
    title: 'Social Butterfly',
    description: 'Share 10 posts in the community',
    icon: '🦋',
    locked: false,
  },
  {
    id: '5',
    title: 'Zen Master',
    description: 'Complete 50 meditation sessions',
    icon: '🧘',
    locked: true,
  },
  {
    id: '6',
    title: 'Heart Opener',
    description: 'Have 5 counseling sessions',
    icon: '💝',
    locked: true,
  },
]

const costumes: Costume[] = [
  {
    id: '1',
    name: 'Classic Peco',
    theme: 'Original',
    preview: '🟣',
    locked: false,
  },
  {
    id: '2',
    name: 'Summer Vibes',
    theme: 'Beach',
    preview: '🏖️',
    locked: false,
  },
  {
    id: '3',
    name: 'Winter Wonder',
    theme: 'Snow',
    preview: '❄️',
    locked: true,
    cost: 500,
  },
  {
    id: '4',
    name: 'Cosmic Peco',
    theme: 'Space',
    preview: '🌌',
    locked: true,
    cost: 750,
  },
  {
    id: '5',
    name: 'Zen Garden',
    theme: 'Nature',
    preview: '🌿',
    locked: true,
    cost: 600,
  },
]

const activityStats = [
  { label: 'Messages Exchanged', value: '1,247', icon: '💬' },
  { label: 'Days Active', value: '89', icon: '📅' },
  { label: 'Total Points Earned', value: '2,450', icon: '⭐' },
  { label: 'Community Posts', value: '34', icon: '📝' },
]

export default function Profile() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <AppWrapper title="My Profile">
      <div className="space-y-8">
        {/* Profile Header */}
        <Card className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Avatar className="w-20 h-20 bg-secondary text-foreground font-bold text-xl">
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-2xl font-bold text-foreground">Alex Johnson</h2>
                <p className="text-muted-foreground">Member since January 2024</p>
                <div className="flex gap-2 mt-2">
                  <Badge className="bg-primary/20 text-primary">Gold Member</Badge>
                  <Badge className="bg-accent/20 text-accent">🔥 12-day streak</Badge>
                </div>
              </div>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <Button variant="outline" className="flex-1 md:flex-auto gap-2">
                <Settings className="w-4 h-4" />
                Edit Profile
              </Button>
              <Button variant="outline" className="flex-1 md:flex-auto gap-2 text-destructive">
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {activityStats.map((stat, idx) => (
            <Card key={idx} className="p-4 text-center">
              <div className="text-2xl mb-2">{stat.icon}</div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-lg grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="costumes">Peco Costumes</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6 mt-6">
            {/* Rewards Section */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 bg-gradient-to-br from-accent/10 to-secondary/10 border-accent/20">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Reward Points Balance</h3>
                    <p className="text-3xl font-bold text-accent">2,450</p>
                    <p className="text-sm text-muted-foreground mt-2">250 points until Platinum tier</p>
                  </div>
                  <Gift className="w-8 h-8 text-accent/40" />
                </div>
                <div className="w-full bg-border rounded-full h-2 mt-4">
                  <div
                    className="bg-accent h-2 rounded-full"
                    style={{ width: '89%' }}
                  />
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                <h3 className="font-semibold text-foreground mb-4">Wellness Level</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-muted-foreground">Emotional Health</span>
                      <span className="font-bold text-foreground">87%</span>
                    </div>
                    <div className="w-full bg-border rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: '87%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-muted-foreground">Engagement Level</span>
                      <span className="font-bold text-foreground">92%</span>
                    </div>
                    <div className="w-full bg-border rounded-full h-2">
                      <div className="bg-secondary h-2 rounded-full" style={{ width: '92%' }} />
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card className="p-6">
              <h3 className="font-semibold text-foreground mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {[
                  { date: 'Today', activity: 'Completed 30-minute meditation session', icon: '🧘' },
                  { date: 'Yesterday', activity: 'Shared wellness journey in community', icon: '📝' },
                  { date: '2 days ago', activity: 'Reached 12-day engagement streak', icon: '🔥' },
                  { date: '3 days ago', activity: 'Earned 150 reward points', icon: '⭐' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 pb-3 border-b border-border last:border-0">
                    <span className="text-lg">{item.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm text-foreground">{item.activity}</p>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-6 mt-6">
            <div className="grid md:grid-cols-3 gap-4">
              {achievements.map((achievement) => (
                <Card
                  key={achievement.id}
                  className={`p-6 text-center transition-all ${
                    achievement.locked
                      ? 'opacity-50 bg-muted/20 border-muted'
                      : 'hover:shadow-md border-primary/20 bg-primary/5'
                  }`}
                >
                  <div className="text-4xl mb-3">{achievement.icon}</div>
                  <h3 className="font-semibold text-foreground mb-1">{achievement.title}</h3>
                  <p className="text-xs text-muted-foreground mb-3">{achievement.description}</p>
                  {achievement.locked ? (
                    <Badge variant="outline" className="text-xs">
                      Locked
                    </Badge>
                  ) : (
                    <Badge className="bg-green-500/20 text-green-700 text-xs">
                      Unlocked
                    </Badge>
                  )}
                  {achievement.unlockedAt && (
                    <p className="text-xs text-muted-foreground mt-2">
                      {achievement.unlockedAt.toLocaleDateString()}
                    </p>
                  )}
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Costumes Tab */}
          <TabsContent value="costumes" className="space-y-6 mt-6">
            <div className="grid md:grid-cols-3 gap-4">
              {costumes.map((costume) => (
                <Card
                  key={costume.id}
                  className={`p-6 text-center cursor-pointer transition-all ${
                    costume.locked
                      ? 'opacity-60 hover:opacity-100'
                      : 'hover:shadow-md hover:border-primary/50'
                  }`}
                >
                  <div className="text-5xl mb-4">{costume.preview}</div>
                  <h3 className="font-semibold text-foreground mb-1">{costume.name}</h3>
                  <Badge variant="outline" className="text-xs mb-4">
                    {costume.theme}
                  </Badge>

                  {costume.locked ? (
                    <div className="space-y-2">
                      <Badge className="bg-yellow-500/20 text-yellow-700 w-full">
                        Locked
                      </Badge>
                      <p className="text-sm font-bold text-accent">{costume.cost} points</p>
                      <Button size="sm" variant="outline" className="w-full">
                        Unlock
                      </Button>
                    </div>
                  ) : (
                    <Button size="sm" className="w-full bg-primary">
                      Equip
                    </Button>
                  )}
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppWrapper>
  )
}
