'use client';

import { useState } from 'react';
import { Search, Filter, Star, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const menuItems = [
  {
    id: 1,
    name: 'AI Signature Blend',
    category: 'Hot Coffee',
    price: '₹499',
    description: 'Our AI-curated signature blend with notes of dark chocolate and citrus',
    image: 'https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg',
    rating: 4.9,
    isNew: true,
    size: ['Small', 'Medium', 'Large'],
  },
  {
    id: 2,
    name: 'Neural Network Latte',
    category: 'Hot Coffee',
    price: '₹549',
    description: 'Creamy latte with our AI-optimized espresso blend',
    image: 'https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg',
    rating: 4.8,
    size: ['Small', 'Medium', 'Large'],
  },
  {
    id: 3,
    name: 'Quantum Cold Brew',
    category: 'Cold Coffee',
    price: '₹419',
    description: 'Smooth cold brew with algorithmic precision',
    image: 'https://images.pexels.com/photos/1458671/pexels-photo-1458671.jpeg',
    rating: 4.7,
    size: ['Medium', 'Large'],
  },
  {
    id: 4,
    name: 'Data-Driven Cappuccino',
    category: 'Hot Coffee',
    price: '₹489',
    description: 'Perfect cappuccino crafted through data analysis',
    image: 'https://images.pexels.com/photos/1839919/pexels-photo-1839919.jpeg',
    rating: 4.6,
    size: ['Small', 'Medium', 'Large'],
  },
  {
    id: 5,
    name: 'Algorithm Iced Tea',
    category: 'Tea',
    price: '₹339',
    description: 'Refreshing iced tea blend optimized for summer',
    image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg',
    rating: 4.5,
    size: ['Medium', 'Large'],
  },
  {
    id: 6,
    name: 'Binary Berry Smoothie',
    category: 'Smoothies',
    price: '₹679',
    description: 'Antioxidant-rich berry smoothie with protein boost',
    image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg',
    rating: 4.4,
    size: ['Medium', 'Large'],
  },
];

const categories = ['All', 'Hot Coffee', 'Cold Coffee', 'Tea', 'Smoothies'];

export function MenuGrid() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search menu items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <Card key={item.id} className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                
                {item.isNew && (
                  <Badge className="absolute top-4 left-4 bg-secondary text-secondary-foreground">
                    New
                  </Badge>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="text-xs">
                    {item.category}
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{item.rating}</span>
                  </div>
                </div>
                
                <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {item.name}
                </h3>
                
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {item.description}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-primary">{item.price}</span>
                  <div className="flex items-center space-x-1">
                    {item.size.map((size) => (
                      <Badge key={size} variant="secondary" className="text-xs">
                        {size}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <Button className="w-full group">
                  <Plus className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <h3 className="text-2xl font-semibold mb-4">No items found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}