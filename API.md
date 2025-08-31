# 📋 API Documentation

## 🔐 Authentication API

### localStorage Authentication System

The current authentication system uses browser localStorage for demo purposes.

#### **Storage Keys**
- `starbucks_demo_users`: Array of registered users
- `starbucks_current_user`: Currently logged-in user

#### **User Object Structure**
```typescript
interface User {
  id: string;           // UUID generated on registration
  email: string;        // User email (unique)
  password: string;     // Plain text (demo only)
  name: string;         // Full name
  createdAt: string;    // ISO date string
}
```

#### **Authentication Methods**

##### Sign Up
```typescript
signUp(email: string, password: string, name: string): Promise<User>
```

**Process:**
1. Validate email format
2. Check if email already exists
3. Create new user with UUID
4. Store in localStorage
5. Set as current user
6. Return user object

**Example:**
```javascript
const user = await signUp('user@example.com', 'password123', 'John Doe');
```

##### Sign In
```typescript
signIn(email: string, password: string): Promise<User>
```

**Process:**
1. Find user by email
2. Validate password
3. Set as current user
4. Return user object

**Example:**
```javascript
const user = await signIn('user@example.com', 'password123');
```

##### Sign Out
```typescript
signOut(): void
```

**Process:**
1. Remove current user from localStorage
2. Update authentication state

**Example:**
```javascript
signOut();
```

##### Get Current User
```typescript
getCurrentUser(): User | null
```

**Process:**
1. Read from localStorage
2. Return parsed user object or null

## 🛍️ Product API

### Product Data Structure

```typescript
interface Product {
  id: number;
  name: string;
  description: string;
  price: string;        // Indian Rupees (₹339)
  image: string;        // Image URL
  category: string;     // 'coffee' | 'beverage' | 'food'
  featured: boolean;    // Featured on homepage
  tags: string[];       // Search tags
}
```

### Menu Categories

#### **Coffee Blends**
- Signature Blend: ₹1,259
- Dark Roast: ₹1,429
- Medium Roast: ₹1,349
- Light Roast: ₹1,179
- Espresso Blend: ₹1,679
- Decaf: ₹1,259

#### **Beverages**
- Latte: ₹419
- Cappuccino: ₹339
- Americano: ₹299
- Frappuccino: ₹519
- Cold Brew: ₹449
- Tea Selection: ₹259

#### **Food Items**
- Pastries: ₹179 - ₹299
- Sandwiches: ₹349 - ₹519
- Salads: ₹419 - ₹579

## 📍 Location API

### Store Data Structure

```typescript
interface Location {
  id: number;
  name: string;
  address: {
    street: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  coordinates: {
    latitude: number;
    longitude: number;
  };
  hours: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  };
  amenities: string[];  // ['wifi', 'parking', 'drive-thru']
  phone: string;
  email: string;
}
```

### Featured Locations

#### **Mumbai Central**
- Address: Shop 101, Phoenix Mills, Lower Parel
- Hours: 7:00 AM - 11:00 PM
- Amenities: WiFi, Parking, AC

#### **Delhi CP**
- Address: Block A, Connaught Place, New Delhi
- Hours: 6:30 AM - 11:30 PM
- Amenities: WiFi, Drive-thru, Outdoor seating

#### **Bangalore Brigade**
- Address: Brigade Road, Near Metro Station
- Hours: 7:00 AM - 10:30 PM
- Amenities: WiFi, Parking, Meeting rooms

## 🎁 Rewards API

### Rewards System Structure

```typescript
interface RewardsData {
  userId: string;
  points: number;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  benefits: string[];
  history: RewardTransaction[];
}

interface RewardTransaction {
  id: string;
  type: 'earned' | 'redeemed';
  points: number;
  description: string;
  date: string;
}
```

### Tier Benefits

#### **Bronze (0-999 points)**
- Free birthday drink
- Mobile order priority
- Member pricing

#### **Silver (1000-2999 points)**
- All Bronze benefits
- Free drink after 125 points
- Bonus point events

#### **Gold (3000-4999 points)**
- All Silver benefits
- Free drink after 100 points
- Exclusive offers
- Free refills

#### **Platinum (5000+ points)**
- All Gold benefits
- Free drink after 75 points
- VIP customer service
- Early access to new products

## 📧 Contact API

### Contact Form Structure

```typescript
interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  timestamp: string;
}
```

### Form Validation

```typescript
const validation = {
  name: {
    required: true,
    minLength: 2,
    maxLength: 50
  },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },
  phone: {
    required: false,
    pattern: /^[+]?[\d\s-()]+$/
  },
  subject: {
    required: true,
    minLength: 5,
    maxLength: 100
  },
  message: {
    required: true,
    minLength: 10,
    maxLength: 500
  }
};
```

## 📰 Blog API

### Blog Post Structure

```typescript
interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
  };
  publishDate: string;
  readTime: string;      // "5 min read"
  category: string;      // 'coffee-culture' | 'recipes' | 'news'
  tags: string[];
  image: string;
  featured: boolean;
}
```

### Blog Categories

#### **Coffee Culture**
- Origin stories
- Brewing techniques
- Coffee around the world

#### **Recipes**
- DIY coffee recipes
- Seasonal specials
- Barista tips

#### **News & Updates**
- New store openings
- Product launches
- Company news

## 🚀 Future Database API

When migrated to Supabase, the API will include:

### **Authentication Endpoints**
- `POST /auth/signup` - User registration
- `POST /auth/signin` - User login
- `POST /auth/signout` - User logout
- `GET /auth/user` - Get current user
- `PUT /auth/user` - Update user profile

### **Product Endpoints**
- `GET /products` - List all products
- `GET /products/:id` - Get product details
- `GET /products/category/:category` - Get products by category
- `GET /products/featured` - Get featured products

### **Order Endpoints**
- `POST /orders` - Create new order
- `GET /orders/:userId` - Get user orders
- `PUT /orders/:id` - Update order status

### **Rewards Endpoints**
- `GET /rewards/:userId` - Get user rewards
- `POST /rewards/earn` - Add points
- `POST /rewards/redeem` - Redeem points

## 🔒 Security Considerations

### Current Implementation
- Client-side only (demo purposes)
- No encryption for passwords
- localStorage persistence

### Production Implementation
- JWT token authentication
- Password hashing (bcrypt)
- HTTPS encryption
- Rate limiting
- Input validation
- SQL injection prevention

## 📊 Response Formats

### Success Response
```json
{
  "success": true,
  "data": { /* Response data */ },
  "message": "Operation completed successfully"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description",
    "details": { /* Additional error info */ }
  }
}
```

---
**API Version: 1.0.0 | Last Updated: August 2025**
