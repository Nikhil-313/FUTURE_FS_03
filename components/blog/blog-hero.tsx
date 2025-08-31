import { BookOpen } from 'lucide-react';

export function BlogHero() {
  return (
    <section className="relative py-20 bg-gradient-to-r from-primary to-primary/80 text-white">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/2079164/pexels-photo-2079164.jpeg"
          alt="Coffee and reading"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center mb-6">
          <BookOpen className="h-6 w-6 text-secondary mr-2" />
          <span className="text-secondary font-medium tracking-wide uppercase text-sm">
            Coffee Stories & AI Insights
          </span>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
          The Starbucks <span className="text-secondary">Stories</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
          Discover the latest in coffee culture, AI innovation, brewing techniques, 
          and stories from our global coffee community.
        </p>
      </div>
    </section>
  );
}