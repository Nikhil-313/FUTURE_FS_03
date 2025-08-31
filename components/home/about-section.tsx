import { Brain, Cpu, Target, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Recommendations',
    description: 'Our advanced AI learns your taste preferences to recommend the perfect coffee blend just for you.',
  },
  {
    icon: Cpu,
    title: 'Precision Brewing',
    description: 'Every cup is brewed with algorithmic precision, ensuring consistent quality and optimal flavor extraction.',
  },
  {
    icon: Target,
    title: 'Personalized Experience',
    description: 'From custom blends to brewing recommendations, everything is tailored to your unique coffee journey.',
  },
  {
    icon: Users,
    title: 'Community Driven',
    description: 'Join thousands of coffee enthusiasts sharing reviews and discovering new favorites together.',
  },
];

export function AboutSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Where <span className="gradient-text">AI Meets</span> Coffee Artistry
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              At Starbucks, we combine centuries-old coffee traditions with exceptional craftsmanship 
              to create an unparalleled coffee experience. Our AI doesn't replace the human touch—it enhances it, 
              helping us understand your preferences better than ever before.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="overflow-hidden group">
              <CardContent className="p-0">
                <img
                  src="https://images.pexels.com/photos/2079164/pexels-photo-2079164.jpeg"
                  alt="Coffee brewing process"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </CardContent>
            </Card>
            
            <Card className="overflow-hidden group mt-8">
              <CardContent className="p-0">
                <img
                  src="https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg"
                  alt="Coffee beans"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </CardContent>
            </Card>
            
            <Card className="overflow-hidden group -mt-8">
              <CardContent className="p-0">
                <img
                  src="https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg"
                  alt="Latte art"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </CardContent>
            </Card>
            
            <Card className="overflow-hidden group">
              <CardContent className="p-0">
                <img
                  src="https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg"
                  alt="Coffee shop atmosphere"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}