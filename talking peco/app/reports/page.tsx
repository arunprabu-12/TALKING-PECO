'use client'

import { AppWrapper } from '@/components/app-wrapper'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { TrendingUp, Smile, Activity, Award } from 'lucide-react'

const moodData = [
  { date: 'Mon', mood: 65, energy: 70 },
  { date: 'Tue', mood: 72, energy: 68 },
  { date: 'Wed', mood: 68, energy: 75 },
  { date: 'Thu', mood: 80, energy: 82 },
  { date: 'Fri', mood: 85, energy: 88 },
  { date: 'Sat', mood: 88, energy: 90 },
  { date: 'Sun', mood: 82, energy: 85 },
]

const activityData = [
  { name: 'Meditation', value: 35, fill: 'hsl(var(--chart-1))' },
  { name: 'Exercise', value: 25, fill: 'hsl(var(--chart-2))' },
  { name: 'Social', value: 20, fill: 'hsl(var(--chart-3))' },
  { name: 'Creative', value: 20, fill: 'hsl(var(--chart-4))' },
]

const rewardStats = [
  { category: 'Week 1', points: 450 },
  { category: 'Week 2', points: 620 },
  { category: 'Week 3', points: 580 },
  { category: 'Week 4', points: 750 },
]

export default function Reports() {
  return (
    <AppWrapper title="Wellness Reports">
      <div className="space-y-8">
        {/* Summary Stats */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card className="p-4 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Avg Mood</span>
              <Smile className="w-4 h-4 text-primary" />
            </div>
            <p className="text-2xl font-bold text-foreground">7.8/10</p>
            <Badge className="mt-2 bg-green-500/20 text-green-700">↑ 12% up</Badge>
          </Card>

          <Card className="p-4 bg-gradient-to-br from-secondary/5 to-secondary/10 border-secondary/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">This Week</span>
              <Activity className="w-4 h-4 text-secondary" />
            </div>
            <p className="text-2xl font-bold text-foreground">18 hrs</p>
            <Badge className="mt-2 bg-green-500/20 text-green-700">Active</Badge>
          </Card>

          <Card className="p-4 bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Streak</span>
              <TrendingUp className="w-4 h-4 text-accent" />
            </div>
            <p className="text-2xl font-bold text-foreground">12 days</p>
            <Badge className="mt-2 bg-green-500/20 text-green-700">🔥 Hot</Badge>
          </Card>

          <Card className="p-4 bg-gradient-to-br from-primary/5 to-secondary/10 border-primary/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Total Points</span>
              <Award className="w-4 h-4 text-primary" />
            </div>
            <p className="text-2xl font-bold text-foreground">2,450</p>
            <Badge className="mt-2 bg-green-500/20 text-green-700">Gold Tier</Badge>
          </Card>
        </div>

        {/* Mood Tracking Chart */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-6 text-foreground">Mood & Energy Tracking</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={moodData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))', 
                  border: '1px solid hsl(var(--border))'
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="mood" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={{ fill: 'hsl(var(--chart-1))' }} />
              <Line type="monotone" dataKey="energy" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={{ fill: 'hsl(var(--chart-2))' }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Activity Distribution and Rewards */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-6 text-foreground">Activity Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={activityData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {activityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-6 text-foreground">Reward Points Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={rewardStats} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="category" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))'
                  }}
                />
                <Bar dataKey="points" fill="hsl(var(--chart-1))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Weekly Summary */}
        <Card className="p-6 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
          <h2 className="text-lg font-semibold mb-4 text-foreground">Weekly Emotional Summary</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Dominant Emotion</span>
              <Badge className="bg-primary/20 text-primary">Joy & Contentment</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Key Insights</span>
              <span className="text-sm text-foreground">Consistent routine improves mood</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Recommendation</span>
              <span className="text-sm text-foreground">Keep up the meditation practice!</span>
            </div>
          </div>
        </Card>
      </div>
    </AppWrapper>
  )
}
