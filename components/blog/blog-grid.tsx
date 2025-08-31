'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, User, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const blogPosts = [
  {
    id: 1,
    title: 'The Science Behind AI Coffee Curation',
    excerpt: 'How machine learning algorithms analyze thousands of flavor profiles to create the perfect blend for your taste buds.',
    author: 'Dr. Sarah Chen',
    date: '2025-01-15',
    readTime: '8 min read',
    category: 'AI & Technology',
    image: 'https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg',
    featured: true,
  },
  {
    id: 2,
    title: 'Sustainable Coffee Farming with AI',
    excerpt: 'Exploring how artificial intelligence is revolutionizing sustainable coffee farming practices worldwide.',
    author: 'Maria Rodriguez',
    date: '2025-01-12',
    readTime: '6 min read',
    category: 'Sustainability',
    image: 'https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg',
  },
  {
    id: 3,
    title: 'The Perfect Brew: Temperature and Time',
    excerpt: 'Master the art of coffee brewing with our AI-powered insights on optimal temperature and timing.',
    author: 'James Wilson',
    date: '2025-01-10',
    readTime: '5 min read',
    category: 'Brewing Tips',
    image: 'https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg',
  },
  {
    id: 4,
    title: 'Cold Brew Innovation: Beyond Traditional Methods',
    excerpt: 'Discover how we use data analytics to perfect the cold brew process and create unique flavor profiles.',
    author: 'Alex Thompson',
    date: '2025-01-08',
    readTime: '7 min read',
    category: 'Innovation',
    image: 'https://images.pexels.com/photos/1458671/pexels-photo-1458671.jpeg',
  },
  {
    id: 5,
    title: 'Coffee Culture Around the World',
    excerpt: 'A journey through global coffee traditions and how AI helps us appreciate diverse brewing methods.',
    author: 'Isabella Kumar',
    date: '2025-01-05',
    readTime: '9 min read',
    category: 'Culture',
    image: 'https://images.pexels.com/photos/1839919/pexels-photo-1839919.jpeg',
  },
  {
    id: 6,
    title: 'Health Benefits of Smart Coffee Consumption',
    excerpt: 'Learn how AI can help optimize your coffee intake for maximum health benefits and energy levels.',
    author: 'Dr. Michael Foster',
    date: '2025-01-03',
    readTime: '6 min read',
    category: 'Health & Wellness',
    image: 'https://images.pexels.com/photos/2079164/pexels-photo-2079164.jpeg',
  },
];

const categories = ['All', 'AI & Technology', 'Sustainability', 'Brewing Tips', 'Innovation', 'Culture', 'Health & Wellness'];

export function BlogGrid() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts = blogPosts.filter((post) =>
    selectedCategory === 'All' || post.category === selectedCategory
  );

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-12 justify-center">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="transition-all duration-200"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Featured Post */}
        {featuredPost && selectedCategory === 'All' && (
          <Card className="mb-16 overflow-hidden group hover:shadow-xl transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative overflow-hidden">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-64 lg:h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <Badge className="absolute top-4 left-4 bg-secondary text-secondary-foreground">
                  Featured
                </Badge>
              </div>
              
              <CardContent className="p-8 flex flex-col justify-center">
                <Badge variant="outline" className="w-fit mb-4">
                  {featuredPost.category}
                </Badge>
                
                <h2 className="text-3xl font-display font-bold mb-4 group-hover:text-primary transition-colors">
                  {featuredPost.title}
                </h2>
                
                <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    {featuredPost.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {featuredPost.date}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {featuredPost.readTime}
                  </div>
                </div>
                
                <Button className="w-fit group" asChild>
                  <Link href={`/blog/${featuredPost.id}`}>
                    Read Article
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </div>
          </Card>
        )}

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post) => (
            <Card key={post.id} className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1" asChild>
              <Link href={`/blog/${post.id}`}>
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <CardContent className="p-6">
                  <Badge variant="outline" className="mb-3 text-xs">
                    {post.category}
                  </Badge>
                  
                  <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <User className="h-3 w-3" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-3 w-3" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}