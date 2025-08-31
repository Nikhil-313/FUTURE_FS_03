import { Metadata } from 'next';
import { BlogHero } from '@/components/blog/blog-hero';
import { BlogGrid } from '@/components/blog/blog-grid';

export const metadata: Metadata = {
  title: 'Blog - Starbucks | Coffee Culture & Stories',
  description: 'Discover the latest in coffee culture, AI innovation, and brewing techniques. Read our expert insights and coffee stories.',
};

export default function BlogPage() {
  return (
    <div className="pt-16">
      <BlogHero />
      <BlogGrid />
    </div>
  );
}