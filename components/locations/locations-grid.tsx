'use client';

import { useState } from 'react';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const locations = [
  {
    id: 1,
    name: 'Starbucks Downtown',
    address: '123 Main Street, Downtown District',
    city: 'San Francisco, CA',
    phone: '(555) 123-4567',
    hours: '6:00 AM - 10:00 PM',
    image: 'https://images.pexels.com/photos/2079164/pexels-photo-2079164.jpeg',
    features: ['Wi-Fi', 'Drive-Thru', 'Outdoor Seating', 'AI Ordering'],
    distance: '0.3 miles',
  },
  {
    id: 2,
    name: 'Starbucks Tech Hub',
    address: '456 Innovation Blvd, Tech Quarter',
    city: 'San Francisco, CA',
    phone: '(555) 234-5678',
    hours: '5:30 AM - 11:00 PM',
    image: 'https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg',
    features: ['Wi-Fi', 'Meeting Rooms', 'AI Ordering', 'Co-working Space'],
    distance: '1.2 miles',
  },
  {
    id: 3,
    name: 'Starbucks Waterfront',
    address: '789 Harbor View, Marina District',
    city: 'San Francisco, CA',
    phone: '(555) 345-6789',
    hours: '6:30 AM - 9:00 PM',
    image: 'https://images.pexels.com/photos/1458671/pexels-photo-1458671.jpeg',
    features: ['Wi-Fi', 'Outdoor Seating', 'Bay Views', 'AI Ordering'],
    distance: '2.1 miles',
  },
  {
    id: 4,
    name: 'Starbucks University',
    address: '321 Campus Drive, University Area',
    city: 'San Francisco, CA',
    phone: '(555) 456-7890',
    hours: '5:00 AM - 12:00 AM',
    image: 'https://images.pexels.com/photos/1839919/pexels-photo-1839919.jpeg',
    features: ['Wi-Fi', '24/7 Study Zone', 'AI Ordering', 'Student Discounts'],
    distance: '3.5 miles',
  },
];

export function LocationsGrid() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLocations = locations.filter((location) =>
    location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    location.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
    location.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search */}
        <div className="mb-12">
          <div className="relative max-w-md mx-auto">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by location or address..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredLocations.map((location) => (
            <Card key={location.id} className="group hover:shadow-lg transition-all duration-300">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={location.image}
                  alt={location.name}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-secondary text-secondary-foreground">
                    {location.distance}
                  </Badge>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="font-display text-2xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {location.name}
                </h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm">{location.address}</p>
                      <p className="text-sm text-muted-foreground">{location.city}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{location.hours}</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{location.phone}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {location.features.map((feature) => (
                    <Badge key={feature} variant="secondary" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex space-x-2">
                  <Button className="flex-1 group">
                    <Navigation className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                    Get Directions
                  </Button>
                  <Button variant="outline" className="flex-1">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}