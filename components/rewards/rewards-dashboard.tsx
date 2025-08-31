'use client';

import { Crown, Gift, Star, Coffee, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const rewards = [
  {
    id: 1,
    title: 'Free Signature Blend',
    points: 150,
    description: 'Redeem for any small signature blend coffee',
    icon: Coffee,
    available: true,
  },
  {
    id: 2,
    title: 'Premium Latte',
    points: 200,
    description: 'Any size premium latte of your choice',
    icon: Star,
    available: true,
  },
  {
    id: 3,
    title: 'VIP Experience',
    points: 500,
    description: 'Skip the line and get exclusive access',
    icon: Crown,
    available: false,
  },
];

const recentActivity = [
  { date: '2025-01-15', action: 'Purchased AI Signature Blend', points: '+25' },
  { date: '2025-01-12', action: 'Redeemed Free Coffee', points: '-150' },
  { date: '2025-01-10', action: 'Purchased Neural Network Latte', points: '+30' },
  { date: '2025-01-08', action: 'Bonus Points - Weekend Special', points: '+50' },
];

export function RewardsDashboard() {
  const currentPoints = 325;
  const nextRewardPoints = 500;
  const progressPercentage = (currentPoints / nextRewardPoints) * 100;

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Points Overview */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-gradient-to-r from-primary to-primary/80 text-white">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-display font-bold mb-2">
                      {currentPoints} Points
                    </h2>
                    <p className="text-white/80">
                      You're {nextRewardPoints - currentPoints} points away from your next reward
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-secondary text-secondary-foreground mb-2">
                      Gold Member
                    </Badge>
                    <div className="flex items-center text-secondary">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      <span className="text-sm">+15% bonus</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress to next reward</span>
                    <span>{currentPoints}/{nextRewardPoints}</span>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Available Rewards */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Gift className="h-5 w-5 mr-2 text-primary" />
                  Available Rewards
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {rewards.map((reward) => (
                    <Card key={reward.id} className={`transition-all duration-300 ${
                      reward.available 
                        ? 'hover:shadow-md cursor-pointer border-primary/20' 
                        : 'opacity-60'
                    }`}>
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-3">
                          <div className={`p-2 rounded-full ${
                            reward.available ? 'bg-primary/10' : 'bg-muted'
                          }`}>
                            <reward.icon className={`h-5 w-5 ${
                              reward.available ? 'text-primary' : 'text-muted-foreground'
                            }`} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <h3 className="font-semibold">{reward.title}</h3>
                              <Badge variant={reward.available ? 'default' : 'secondary'}>
                                {reward.points} pts
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">
                              {reward.description}
                            </p>
                            <Button 
                              size="sm" 
                              disabled={!reward.available || currentPoints < reward.points}
                              className="w-full"
                            >
                              {currentPoints >= reward.points ? 'Redeem' : 'Not enough points'}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3 pb-3 border-b border-border last:border-0">
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.date}</p>
                      </div>
                      <Badge 
                        variant={activity.points.startsWith('+') ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {activity.points}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}