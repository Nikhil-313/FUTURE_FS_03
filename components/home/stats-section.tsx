import { Coffee, Users, MapPin, Award } from 'lucide-react';

const stats = [
  {
    icon: Coffee,
    value: '2.5M+',
    label: 'Cups Served',
    description: 'Premium coffee experiences delivered',
  },
  {
    icon: Users,
    value: '150K+',
    label: 'Happy Customers',
    description: 'Coffee lovers in our community',
  },
  {
    icon: MapPin,
    value: '500+',
    label: 'Locations',
    description: 'Coffee shops worldwide',
  },
  {
    icon: Award,
    value: '98%',
    label: 'Satisfaction Rate',
    description: 'Customer satisfaction score',
  },
];

export function StatsSection() {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Brewing Excellence <span className="text-secondary">Since Day One</span>
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-3xl mx-auto">
            Our commitment to quality and innovation has made us a leader in the coffee industry.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/20 mb-4 group-hover:bg-secondary/30 transition-colors">
                <stat.icon className="h-8 w-8 text-secondary" />
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-2 font-display">
                {stat.value}
              </div>
              <div className="text-lg font-semibold mb-1 text-secondary">
                {stat.label}
              </div>
              <div className="text-sm text-primary-foreground/70">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}