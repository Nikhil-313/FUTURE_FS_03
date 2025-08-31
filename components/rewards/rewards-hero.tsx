import { Gift } from 'lucide-react';

export function RewardsHero() {
  return (
    <section className="relative py-20 bg-gradient-to-r from-secondary to-secondary/80 text-white">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg"
          alt="Coffee rewards"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 to-secondary/70" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center mb-6">
          <Gift className="h-6 w-6 text-white mr-2" />
          <span className="font-medium tracking-wide uppercase text-sm">
            Starbucks Rewards Program
          </span>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
          Earn Points, <span className="text-primary">Get Rewards</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
          Join our exclusive rewards program and earn points with every purchase. 
          Unlock free drinks, exclusive offers, and premium benefits.
        </p>
      </div>
    </section>
  );
}