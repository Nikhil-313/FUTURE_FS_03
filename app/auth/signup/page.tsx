import type { Metadata } from 'next';
import { SignupForm } from '@/components/auth/signup-form';

export const metadata: Metadata = {
  title: 'Sign Up - Starbucks | Join Our Coffee Community',
  description: 'Join Starbucks and unlock exclusive rewards, personalized recommendations, and premium coffee experiences.',
};

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary/20 px-4 py-12">
      <SignupForm />
    </div>
  );
}