import { Sparkles } from 'lucide-react';

export function MenuHero() {
  return (
    <section className="relative py-20 bg-gradient-to-r from-primary to-primary/80 text-white overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg"
          alt="Coffee beans"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center mb-6">
          <Sparkles className="h-6 w-6 text-secondary mr-2" />
          <span className="text-secondary font-medium tracking-wide uppercase text-sm">
            AI-Curated Menu
          </span>
          <Sparkles className="h-6 w-6 text-secondary ml-2" />
        </div>
        
        <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
          Discover Your <span className="text-secondary">Perfect Blend</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
          Explore our collection of premium coffee blends, each one crafted with precision 
          and enhanced by artificial intelligence to deliver exceptional flavor profiles.
        </p>
      </div>
    </section>
  );
}