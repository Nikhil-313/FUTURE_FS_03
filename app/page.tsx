import { Hero } from '@/components/home/hero';
import { FeaturedProducts } from '@/components/home/featured-products';
import { AboutSection } from '@/components/home/about-section';
import { NewsletterSection } from '@/components/home/newsletter-section';
import { StatsSection } from '@/components/home/stats-section';

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <FeaturedProducts />
      <AboutSection />
      <StatsSection />
      <NewsletterSection />
    </div>
  );
}