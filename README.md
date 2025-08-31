# ☕ Starbucks Coffee Shop Website

A modern, responsive coffee shop website built with Next.js 13, featuring a complete rebrand of Starbucks with Indian pricing and localStorage-based authentication system.

## 🌟 Features

### ✨ **Core Features**
- 🎨 **Complete Starbucks Rebrand** - Professional coffee shop experience
- 💰 **Indian Pricing** - All prices in Indian Rupees (₹339 - ₹2,099)
- 📱 **Fully Responsive** - Works seamlessly on mobile, tablet, and desktop
- 🔐 **Authentication System** - User registration and login with localStorage
- 🛍️ **Product Catalog** - Coffee blends, beverages, and menu items
- 📍 **Store Locator** - Multiple Starbucks locations
- 🎁 **Rewards Program** - Loyalty points and exclusive offers
- 📝 **Blog Section** - Coffee culture and stories
- 📞 **Contact Form** - Customer support integration

### 🛠️ **Technical Features**
- ⚡ **Next.js 13** - App Router with TypeScript
- 🎭 **Tailwind CSS** - Utility-first styling
- 🧩 **Radix UI** - Accessible component library
- 🎯 **React Hook Form** - Form validation
- 🎨 **Lucide Icons** - Beautiful icon set
- 📦 **localStorage** - Client-side data persistence
- 🔄 **Hot Reload** - Development efficiency

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd starbucks-coffee-shop
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Update the values in `.env.local` as needed.

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
starbucks-coffee-shop/
├── 📂 app/                     # Next.js 13 App Router
│   ├── 📂 auth/               # Authentication pages
│   │   ├── 📂 login/          # Login page
│   │   └── 📂 signup/         # Registration page
│   ├── 📂 blog/               # Blog listing page
│   ├── 📂 contact/            # Contact form page
│   ├── 📂 locations/          # Store locator page
│   ├── 📂 menu/               # Product catalog page
│   ├── 📂 migration/          # Database migration tools
│   ├── 📂 rewards/            # Loyalty program page
│   ├── 📄 globals.css         # Global styles
│   ├── 📄 layout.tsx          # Root layout component
│   └── 📄 page.tsx            # Homepage
├── 📂 components/             # Reusable UI components
│   ├── 📂 auth/               # Authentication components
│   ├── 📂 blog/               # Blog-related components
│   ├── 📂 contact/            # Contact form components
│   ├── 📂 home/               # Homepage sections
│   ├── 📂 locations/          # Store locator components
│   ├── 📂 menu/               # Menu and product components
│   ├── 📂 rewards/            # Rewards program components
│   └── 📂 ui/                 # Base UI components (buttons, forms, etc.)
├── 📂 hooks/                  # Custom React hooks
├── 📂 lib/                    # Utility functions and configurations
├── 📂 public/                 # Static assets
├── 📄 .env.local              # Environment variables
├── 📄 package.json            # Dependencies and scripts
├── 📄 tailwind.config.ts      # Tailwind CSS configuration
└── 📄 tsconfig.json           # TypeScript configuration
```

## 🎯 Pages Overview

| Page | Route | Description |
|------|-------|-------------|
| **Homepage** | `/` | Hero section, featured products, about |
| **Menu** | `/menu` | Coffee catalog with pricing |
| **Locations** | `/locations` | Store finder with addresses |
| **Rewards** | `/rewards` | Loyalty program details |
| **Blog** | `/blog` | Coffee stories and articles |
| **Contact** | `/contact` | Contact form and information |
| **Login** | `/auth/login` | User authentication |
| **Signup** | `/auth/signup` | User registration |

## 🔐 Authentication System

### Current Implementation (localStorage)
- **Storage**: Browser localStorage
- **Keys**: `starbucks_demo_users`, `starbucks_current_user`
- **Features**: Registration, login, session management
- **Security**: Client-side only (demo purposes)

### Demo Credentials
```
Email: test@example.com
Password: password123
```

### Future Database Migration
- Database setup guide: `DATABASE_SETUP.md`
- Migration interface: `/migration`
- Supabase components ready for upgrade

## 💰 Pricing Structure

All prices converted to Indian Rupees:

| Category | Price Range |
|----------|-------------|
| **Coffee Blends** | ₹1,259 - ₹2,099 |
| **Beverages** | ₹339 - ₹679 |
| **Special Offers** | Up to 25% off |

## 🎨 Design System

### Color Palette
- **Primary**: Coffee brown tones
- **Secondary**: Warm accent colors
- **Background**: Clean whites and subtle grays
- **Text**: High contrast for accessibility

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)
- **Responsive**: Scales across all devices

### Components
- **Buttons**: Multiple variants and sizes
- **Forms**: Validation and error handling
- **Cards**: Product and content display
- **Navigation**: Responsive hamburger menu

## 🛠️ Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
```

### Code Quality
- **TypeScript** - Type safety
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks (if configured)

### Performance
- **Next.js Optimization** - Automatic code splitting
- **Image Optimization** - Next.js Image component
- **Font Optimization** - Google Fonts with display swap
- **Bundle Analysis** - Webpack bundle analyzer

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Features
- Mobile-first approach
- Touch-friendly navigation
- Optimized images for all screen sizes
- Responsive typography and spacing

## 🔧 Configuration Files

### Key Configuration
- `tailwind.config.ts` - Tailwind CSS setup
- `next.config.js` - Next.js configuration
- `tsconfig.json` - TypeScript settings
- `components.json` - UI component configuration

## 🚀 Deployment

### Vercel (Recommended)
1. Connect GitHub repository to Vercel
2. Configure environment variables
3. Deploy with automatic CI/CD

### Other Platforms
- **Netlify**: Static site deployment
- **Railway**: Full-stack deployment
- **AWS/GCP**: Cloud platform deployment

## 🔮 Future Enhancements

### Planned Features
- [ ] Real database integration (Supabase)
- [ ] Payment processing
- [ ] Order management system
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Analytics integration
- [ ] PWA capabilities
- [ ] Multi-language support

### Database Migration
When ready to implement real database:
1. Follow `DATABASE_SETUP.md`
2. Use migration tools at `/migration`
3. Replace localStorage with Supabase

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Developer**: Your Name
- **Designer**: Your Name
- **Project Type**: Coffee Shop Website Rebrand

## 📞 Support

For support and questions:
- **Email**: hello@starbucks.com
- **GitHub Issues**: [Create an issue](repository-url/issues)
- **Documentation**: [Wiki](repository-url/wiki)

## 🙏 Acknowledgments

- **Next.js Team** - Amazing React framework
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide** - Beautiful icon library
- **Vercel** - Deployment platform

---

**Built with ❤️ and ☕ using Next.js**
