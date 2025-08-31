'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Coffee } from 'lucide-react';
import { Button } from '@/components/ui/button';

const heroImages = [
  'https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg',
  'https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg',
  'https://images.pexels.com/photos/2079164/pexels-photo-2079164.jpeg',
];

export function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Images */}
      {heroImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentImage ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url(${image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      ))}
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="h-6 w-6 text-secondary mr-2 animate-pulse" />
            <span className="text-secondary font-medium tracking-wide uppercase text-sm">
              AI-Powered Coffee Experience
            </span>
            <Sparkles className="h-6 w-6 text-secondary ml-2 animate-pulse" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
            The Future of
            <span className="block gradient-text">Coffee is Here</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Experience premium coffee blends curated by AI, personalized to your unique taste preferences. 
            Every cup is a journey of flavor, crafted with precision and passion.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="text-lg px-8 py-4 group" asChild>
              <Link href="/menu">
                Explore Menu
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            
            <Button size="lg" variant="outline" className="text-lg px-8 py-4 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white hover:text-primary" asChild>
              <Link href="/rewards">
                <Coffee className="mr-2 h-5 w-5" />
                Join Rewards
              </Link>
            </Button>
          </div>
        </div>
      </div>
      
      {/* Floating Coffee Beans */}
      <div className="absolute top-20 left-10 animate-float opacity-20">
        <Coffee className="h-8 w-8 text-secondary" />
      </div>
      <div className="absolute top-40 right-20 animate-float opacity-20" style={{ animationDelay: '1s' }}>
        <Coffee className="h-6 w-6 text-secondary" />
      </div>
      <div className="absolute bottom-40 left-20 animate-float opacity-20" style={{ animationDelay: '2s' }}>
        <Coffee className="h-10 w-10 text-secondary" />
      </div>
    </section>
  );
}