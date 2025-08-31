'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Star, Heart, ShoppingCart, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const featuredProducts = [
  {
    id: 1,
    name: 'AI Signature Blend',
    description: 'Our AI-curated signature blend with notes of dark chocolate and citrus',
    price: '₹1,599',
    originalPrice: '₹2,099',
    image: 'https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg',
    rating: 4.9,
    reviews: 1247,
    category: 'Coffee Beans',
    isNew: true,
  },
  {
    id: 2,
    name: 'Neural Network Espresso',
    description: 'Bold and intense espresso blend optimized by machine learning',
    price: '₹1,429',
    image: 'https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg',
    rating: 4.8,
    reviews: 892,
    category: 'Espresso',
    isBestseller: true,
  },
  {
    id: 3,
    name: 'Quantum Cold Brew',
    description: 'Smooth cold brew with algorithmic precision in every drop',
    price: '₹1,259',
    image: 'https://images.pexels.com/photos/1458671/pexels-photo-1458671.jpeg',
    rating: 4.7,
    reviews: 634,
    category: 'Cold Brew',
  },
  {
    id: 4,
    name: 'Data-Driven Decaf',
    description: 'Full flavor decaf blend created through data analysis of taste preferences',
    price: '₹1,349',
    image: 'https://images.pexels.com/photos/1839919/pexels-photo-1839919.jpeg',
    rating: 4.6,
    reviews: 445,
    category: 'Decaf',
  },
];

export function FeaturedProducts() {
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 text-sm font-medium">
            Featured Collection
          </Badge>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            AI-Curated <span className="gradient-text">Premium Blends</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover our signature collection of coffee blends, each one carefully crafted using 
            artificial intelligence to create the perfect balance of flavor, aroma, and satisfaction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <Card key={product.id} className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-0 bg-card/50 backdrop-blur-sm">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isNew && (
                    <Badge className="bg-secondary text-secondary-foreground">New</Badge>
                  )}
                  {product.isBestseller && (
                    <Badge className="bg-primary text-primary-foreground">Bestseller</Badge>
                  )}
                </div>
                
                {/* Favorite Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-4 right-4 h-8 w-8 p-0 bg-white/90 hover:bg-white"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleFavorite(product.id);
                  }}
                >
                  <Heart 
                    className={`h-4 w-4 transition-colors ${
                      favorites.includes(product.id) 
                        ? 'fill-red-500 text-red-500' 
                        : 'text-gray-600'
                    }`} 
                  />
                </Button>
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="text-xs">
                    {product.category}
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{product.rating}</span>
                    <span className="text-xs text-muted-foreground">({product.reviews})</span>
                  </div>
                </div>
                
                <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-primary">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        {product.originalPrice}
                      </span>
                    )}
                  </div>
                  
                  <Button size="sm" className="group">
                    <ShoppingCart className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button size="lg" variant="outline" asChild>
            <Link href="/menu">
              View Full Menu
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}