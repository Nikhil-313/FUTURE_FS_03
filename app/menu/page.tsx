import { Metadata } from 'next';
import { MenuHero } from '@/components/menu/menu-hero';
import { MenuGrid } from '@/components/menu/menu-grid';

export const metadata: Metadata = {
  title: 'Menu - Starbucks | Premium Coffee & Beverages',
  description: 'Explore our expertly crafted menu of premium coffee blends, specialty drinks, and artisanal pastries. Find your perfect cup at Starbucks.',
};

export default function MenuPage() {
  return (
    <div className="pt-16">
      <MenuHero />
      <MenuGrid />
    </div>
  );
}