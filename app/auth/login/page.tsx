import type { Metadata } from 'next';
import { LoginForm } from '@/components/auth/login-form';

export const metadata: Metadata = {
  title: 'Login - Starbucks | Access Your Account',
  description: 'Login to your Starbucks account to access rewards, order history, and exclusive member benefits.',
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary/20 px-4 py-12">
      <LoginForm />
    </div>
  );
}