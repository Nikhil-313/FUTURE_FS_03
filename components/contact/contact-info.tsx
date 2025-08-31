import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const contactMethods = [
  {
    icon: Phone,
    title: 'Call Us',
    details: '+1 (555) 123-BREW',
    subtitle: 'Mon-Fri, 8am-8pm PST',
  },
  {
    icon: Mail,
    title: 'Email Us',
    details: 'hello@starbucks.com',
    subtitle: 'We reply within 24 hours',
  },
  {
    icon: MessageCircle,
    title: 'Live Chat',
    details: 'Available 24/7',
    subtitle: 'Instant AI-powered support',
  },
];

const headquarters = {
  address: '123 Innovation Street',
  city: 'San Francisco, CA 94102',
  hours: 'Monday - Friday: 9:00 AM - 6:00 PM',
};

export function ContactInfo() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-display">Get in Touch</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {contactMethods.map((method, index) => (
            <div key={index} className="flex items-start space-x-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
              <div className="flex-shrink-0">
                <method.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">{method.title}</h3>
                <p className="text-primary font-medium">{method.details}</p>
                <p className="text-sm text-muted-foreground">{method.subtitle}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <MapPin className="h-5 w-5 mr-2 text-primary" />
            Headquarters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <p className="font-medium">{headquarters.address}</p>
            <p className="text-muted-foreground">{headquarters.city}</p>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{headquarters.hours}</span>
            </div>
          </div>
          
          <div className="mt-6 h-48 bg-muted rounded-lg flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <MapPin className="h-8 w-8 mx-auto mb-2" />
              <p className="text-sm">Interactive Map</p>
              <p className="text-xs">Map integration would go here</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}