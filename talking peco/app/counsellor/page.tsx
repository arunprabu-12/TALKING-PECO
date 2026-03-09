'use client'

import { useState } from 'react'
import { AppWrapper } from '@/components/app-wrapper'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BookOpen, Calendar, MessageSquare, Star, Heart, Clock } from 'lucide-react'

interface Counsellor {
  id: string
  name: string
  avatar: string
  specialization: string[]
  bio: string
  rating: number
  reviews: number
  hourlyRate: number
  available: boolean
}

interface Resource {
  id: string
  title: string
  category: string
  description: string
  duration: string
  icon: string
}

const counsellors: Counsellor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Mitchell',
    avatar: 'SM',
    specialization: ['Anxiety', 'Depression', 'Stress'],
    bio: 'Licensed therapist with 10+ years of experience in cognitive behavioral therapy.',
    rating: 4.9,
    reviews: 287,
    hourlyRate: 80,
    available: true,
  },
  {
    id: '2',
    name: 'James Chen',
    avatar: 'JC',
    specialization: ['Relationships', 'Trauma', 'Life Coaching'],
    bio: 'Certified counselor specializing in trauma recovery and emotional wellness.',
    rating: 4.8,
    reviews: 214,
    hourlyRate: 75,
    available: true,
  },
  {
    id: '3',
    name: 'Dr. Elena Rodriguez',
    avatar: 'ER',
    specialization: ['Grief', 'Loss', 'Resilience'],
    bio: 'Compassionate therapist helping clients navigate life transitions.',
    rating: 4.95,
    reviews: 156,
    hourlyRate: 90,
    available: false,
  },
]

const resources: Resource[] = [
  {
    id: '1',
    title: 'Understanding Anxiety',
    category: 'Education',
    description: 'A comprehensive guide to anxiety disorders and evidence-based coping strategies.',
    duration: '15 min read',
    icon: '📚',
  },
  {
    id: '2',
    title: 'Breathing Techniques',
    category: 'Technique',
    description: 'Learn 5 powerful breathing exercises to calm your nervous system.',
    duration: '8 min video',
    icon: '🫁',
  },
  {
    id: '3',
    title: 'Sleep Hygiene Guide',
    category: 'Wellness',
    description: 'Improve your sleep quality with expert-recommended practices.',
    duration: '12 min read',
    icon: '😴',
  },
  {
    id: '4',
    title: 'Journaling for Healing',
    category: 'Technique',
    description: 'Discover how journaling can support your emotional healing journey.',
    duration: '10 min video',
    icon: '📝',
  },
]

export default function Counsellor() {
  const [selectedCounsellor, setSelectedCounsellor] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState('counsellors')

  return (
    <AppWrapper title="Mental Health Support">
      <div className="space-y-8">
        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="counsellors">Find Counsellor</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>

          {/* Counsellors Tab */}
          <TabsContent value="counsellors" className="space-y-6 mt-6">
            {/* AI Recommendation Panel */}
            <Card className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Peco's Recommendation</h3>
                  <p className="text-sm text-muted-foreground">Based on your recent conversations and wellness goals, I recommend:</p>
                </div>
                <Heart className="w-6 h-6 text-primary/60" />
              </div>
              <div className="bg-card/50 rounded-lg p-4 border border-primary/20">
                <p className="text-foreground">
                  You've mentioned stress and anxiety several times. Dr. Sarah Mitchell's approach to CBT could be particularly helpful for you. She has excellent reviews and availability.
                </p>
              </div>
            </Card>

            {/* Counsellor Cards */}
            <div className="grid md:grid-cols-2 gap-6">
              {counsellors.map((counsellor) => (
                <Card
                  key={counsellor.id}
                  className={`p-6 cursor-pointer transition-all ${
                    selectedCounsellor === counsellor.id
                      ? 'border-primary/50 bg-primary/5'
                      : 'hover:shadow-md'
                  }`}
                  onClick={() => setSelectedCounsellor(counsellor.id)}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12 bg-secondary text-foreground font-bold">
                        <AvatarFallback>{counsellor.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-foreground">{counsellor.name}</h3>
                        <p className="text-xs text-muted-foreground">{counsellor.specialization[0]}</p>
                      </div>
                    </div>
                    {counsellor.available && (
                      <Badge className="bg-green-500/20 text-green-700">Available</Badge>
                    )}
                  </div>

                  {/* Bio */}
                  <p className="text-sm text-muted-foreground mb-4">{counsellor.bio}</p>

                  {/* Specializations */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {counsellor.specialization.map((spec) => (
                      <Badge key={spec} variant="outline" className="text-xs bg-accent/10 text-accent border-accent/20">
                        {spec}
                      </Badge>
                    ))}
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4 border-t border-border pt-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-foreground">{counsellor.rating}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">({counsellor.reviews} reviews)</span>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-1"
                      disabled={!counsellor.available}
                    >
                      <Calendar className="w-3 h-3" />
                      Book
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-1"
                      disabled={!counsellor.available}
                    >
                      <MessageSquare className="w-3 h-3" />
                      Chat
                    </Button>
                  </div>

                  {!counsellor.available && (
                    <Button variant="outline" size="sm" className="w-full mt-2 gap-1">
                      <Clock className="w-3 h-3" />
                      Notify Me
                    </Button>
                  )}

                  <p className="text-xs text-muted-foreground mt-3 text-center">
                    ${counsellor.hourlyRate}/hour
                  </p>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Resources Tab */}
          <TabsContent value="resources" className="space-y-6 mt-6">
            {/* Resource Categories */}
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              {['Education', 'Technique', 'Wellness'].map((category) => (
                <Button
                  key={category}
                  variant="outline"
                  className="h-auto p-4 justify-start"
                >
                  <span className="text-lg mr-3">{category === 'Education' ? '📚' : category === 'Technique' ? '🎯' : '✨'}</span>
                  <span className="text-foreground font-medium">{category}</span>
                </Button>
              ))}
            </div>

            {/* Resources Grid */}
            <div className="grid md:grid-cols-2 gap-4">
              {resources.map((resource) => (
                <Card
                  key={resource.id}
                  className="p-6 hover:shadow-md transition-all cursor-pointer hover:border-primary/50"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl">{resource.icon}</span>
                    <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/20">
                      {resource.category}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{resource.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{resource.description}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <span className="text-xs text-muted-foreground">{resource.duration}</span>
                    <Button size="sm" variant="outline" className="h-7">
                      Explore
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {/* Mental Health Tips */}
            <Card className="p-6 bg-gradient-to-r from-accent/10 to-secondary/10 border-accent/20">
              <div className="flex items-start gap-3">
                <BookOpen className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Quick Tips for Better Mental Health</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Practice self-compassion - treat yourself like a good friend</li>
                    <li>• Maintain consistent sleep and exercise routines</li>
                    <li>• Connect with others - isolation increases mental health risks</li>
                    <li>• Seek professional help when needed - it's a sign of strength</li>
                  </ul>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppWrapper>
  )
}
