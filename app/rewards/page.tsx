import { Metadata } from 'next';
import { RewardsHero } from '@/components/rewards/rewards-hero';
import { RewardsDashboard } from '@/components/rewards/rewards-dashboard';
import { ProtectedRoute } from '@/components/auth/protected-route';

export const metadata: Metadata = {
  title: 'Rewards - Starbucks | Earn Points, Get Free Coffee',
  description: 'Join the Starbucks Rewards program and earn points with every purchase. Get free drinks, exclusive offers, and premium benefits.',
};

export default function RewardsPage() {
  return (
    <ProtectedRoute>
      <div className="pt-16">
        <RewardsHero />
        <RewardsDashboard />
      </div>
    </ProtectedRoute>
  );
}