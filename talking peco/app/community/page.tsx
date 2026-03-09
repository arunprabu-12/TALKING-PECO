'use client'

import { useState } from 'react'
import { AppWrapper } from '@/components/app-wrapper'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Heart, MessageCircle, Share2, Eye } from 'lucide-react'

interface Post {
  id: string
  author: string
  avatar: string
  timestamp: string
  content: string
  tags: string[]
  likes: number
  comments: number
  views: number
  liked: boolean
}

const initialPosts: Post[] = [
  {
    id: '1',
    author: 'Emma S.',
    avatar: 'ES',
    timestamp: '2 hours ago',
    content: 'Just completed my 30-day meditation challenge! Feeling so calm and centered. Peco has been such an amazing guide through this journey.',
    tags: ['meditation', 'wellness', 'achievement'],
    likes: 234,
    comments: 18,
    views: 1200,
    liked: false,
  },
  {
    id: '2',
    author: 'Marcus J.',
    avatar: 'MJ',
    timestamp: '4 hours ago',
    content: 'Struggling with anxiety today, but the community support and Peco\'s insights really helped. Grateful for this safe space to share.',
    tags: ['anxiety', 'support', 'gratitude'],
    likes: 156,
    comments: 24,
    views: 890,
    liked: false,
  },
  {
    id: '3',
    author: 'Sophia L.',
    avatar: 'SL',
    timestamp: '6 hours ago',
    content: 'My favorite part of the day is our chat time with Peco. It\'s like having a best friend who always understands and cares about your emotional well-being.',
    tags: ['companionship', 'daily-routine', 'positive'],
    likes: 412,
    comments: 32,
    views: 2100,
    liked: false,
  },
]

export default function Community() {
  const [posts, setPosts] = useState<Post[]>(initialPosts)
  const [isAnonymous, setIsAnonymous] = useState(false)
  const [newPostContent, setNewPostContent] = useState('')

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    ))
  }

  const handleNewPost = () => {
    if (!newPostContent.trim()) return
    
    const newPost: Post = {
      id: Date.now().toString(),
      author: isAnonymous ? 'Anonymous' : 'You',
      avatar: 'YU',
      timestamp: 'just now',
      content: newPostContent,
      tags: [],
      likes: 0,
      comments: 0,
      views: 0,
      liked: false,
    }
    
    setPosts([newPost, ...posts])
    setNewPostContent('')
  }

  return (
    <AppWrapper title="Community">
      <div className="space-y-8">
        {/* New Post Section */}
        <Card className="p-6 border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
          <h2 className="text-lg font-semibold mb-4 text-foreground">Share Your Story</h2>
          <div className="space-y-4">
            <Textarea
              placeholder="What's on your mind? Share your feelings, achievements, or ask for support..."
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              className="min-h-24 resize-none"
            />
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsAnonymous(!isAnonymous)}
                className={isAnonymous ? 'bg-secondary/20' : ''}
              >
                {isAnonymous ? '🔒 Anonymous' : '👤 Public'}
              </Button>
              <Button
                onClick={handleNewPost}
                disabled={!newPostContent.trim()}
                className="bg-primary hover:bg-primary/90"
              >
                Post
              </Button>
            </div>
          </div>
        </Card>

        {/* Community Feed */}
        <div>
          <h2 className="text-lg font-semibold mb-4 text-foreground">Community Feed</h2>
          <div className="space-y-4">
            {posts.map((post) => (
              <Card key={post.id} className="p-6 hover:shadow-md transition-all">
                {/* Post Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10 bg-secondary text-foreground font-bold">
                      <AvatarFallback>{post.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-foreground">{post.author}</p>
                      <p className="text-xs text-muted-foreground">{post.timestamp}</p>
                    </div>
                  </div>
                  {post.author !== 'You' && (
                    <Button variant="outline" size="sm">
                      Follow
                    </Button>
                  )}
                </div>

                {/* Post Content */}
                <p className="text-foreground mb-4 leading-relaxed">{post.content}</p>

                {/* Tags */}
                {post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs bg-primary/10 text-primary border-primary/20">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                )}

                {/* Post Stats */}
                <div className="border-t border-border pt-3 mb-3 flex gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {post.views} views
                  </span>
                  <span>{post.comments} comments</span>
                </div>

                {/* Post Actions */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 gap-2"
                    onClick={() => handleLike(post.id)}
                  >
                    <Heart
                      className={`w-4 h-4 ${post.liked ? 'fill-red-500 text-red-500' : ''}`}
                    />
                    <span>{post.likes}</span>
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 gap-2">
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.comments}</span>
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 gap-2">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Load More */}
        <div className="flex justify-center">
          <Button variant="outline" className="px-8">
            Load More Posts
          </Button>
        </div>
      </div>
    </AppWrapper>
  )
}
