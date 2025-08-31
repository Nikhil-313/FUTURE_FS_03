import { Metadata } from 'next';
import { LocationsHero } from '@/components/locations/locations-hero';
import { LocationsGrid } from '@/components/locations/locations-grid';

export const metadata: Metadata = {
  title: 'Locations - Starbucks | Find Your Nearest Coffee Shop',
  description: 'Find Starbucks locations near you. Discover our premium coffee shops with exceptional service and warm atmosphere.',
};

export default function LocationsPage() {
  return (
    <div className="pt-16">
      <LocationsHero />
      <LocationsGrid />
    </div>
  );
}