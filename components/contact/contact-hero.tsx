import { MessageCircle } from 'lucide-react';

export function ContactHero() {
  return (
    <section className="relative py-20 bg-gradient-to-r from-primary to-primary/80 text-white">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg"
          alt="Coffee shop contact"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center mb-6">
          <MessageCircle className="h-6 w-6 text-secondary mr-2" />
          <span className="text-secondary font-medium tracking-wide uppercase text-sm">
            Get in Touch
          </span>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
          We'd Love to <span className="text-secondary">Hear From You</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
          Have questions about our AI-powered coffee experience? Need support? 
          Want to partner with us? We're here to help.
        </p>
      </div>
    </section>
  );
}