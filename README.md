# 🎨 DANVERSE Website - AI-Powered Creative Solutions

A professional, modern, and fully responsive website for DANVERSE - a creative agency specializing in AI-powered cinematic content, branding, and digital transformation services.

## 🌟 Features

### ✨ Design & Styling
- **Neon Aesthetic**: Deep Black background with Neon Electric Blue and Magenta accents
- **Advanced Animations**: Float, shimmer, rotate, bounce, glow-pulse effects
- **Gradient Effects**: Sophisticated gradient text and neon glow effects
- **Responsive Design**: Fully responsive across all devices (mobile, tablet, desktop)
- **Smooth Transitions**: Professional page transitions and micro-interactions

### 📱 Pages Implemented
1. **Home** - Hero section with CTA buttons and service overview
2. **About** - Mission statement, services, and why choose us
3. **Services** - 6 comprehensive service offerings with descriptions
4. **Features** - Key features and benefits grid
5. **FAQ** - 10 comprehensive FAQ items with accordion functionality
6. **Global Accounts** - Contact information and global presence details

### 🔧 Technical Stack
- **Frontend**: React 19 + TypeScript + Tailwind CSS 4
- **Backend**: Express 4 + tRPC 11
- **Database**: MySQL with Drizzle ORM
- **Authentication**: Manus OAuth integration
- **Animations**: Custom CSS animations with Intersection Observer
- **Build Tool**: Vite

### 🎯 Key Components
- **ScrollReveal Component**: Smooth fade-in and slide-up animations on scroll
- **Navigation Menu**: Sticky navigation with all page links
- **Professional Footer**: Contact information and social media links
- **Neon Glow Effects**: Custom CSS classes for button and card effects
- **Gradient Text**: Professional gradient text effects on headings

## 🚀 Getting Started

### Prerequisites
- Node.js 22.13.0+
- pnpm or npm
- MySQL database

### Installation

```bash
# Clone the repository
git clone https://github.com/DANVERSE01/Danverse_18nov.git
cd Danverse_18nov

# Install dependencies
pnpm install

# Run database migrations
pnpm db:push

# Start development server
pnpm dev
```

### Development Commands

```bash
# Start dev server
pnpm dev

# Build for production
pnpm build

# Run production build
pnpm start

# Run tests
pnpm test

# Format code
pnpm format

# Lint code
pnpm lint
```

## 📁 Project Structure

```
danverse-website/
├── client/
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom hooks
│   │   ├── lib/             # Utilities and helpers
│   │   ├── contexts/        # React contexts
│   │   ├── App.tsx          # Main app component
│   │   ├── main.tsx         # Entry point
│   │   ├── index.css        # Global styles
│   │   └── const.ts         # Constants
│   └── index.html
├── server/
│   ├── db.ts                # Database queries
│   ├── routers.ts           # tRPC procedures
│   └── _core/               # Core server logic
├── drizzle/
│   └── schema.ts            # Database schema
├── shared/                  # Shared types and constants
└── package.json
```

## 🎨 Color Scheme

- **Background**: Deep Black (`#0a0a0a`)
- **Primary**: Neon Electric Blue (`oklch(0.7 0.25 264)`)
- **Accent**: Magenta (`oklch(0.65 0.28 288)`)
- **Text**: Light Gray (`oklch(0.95 0.01 264)`)
- **Border**: Subtle Gray (`oklch(0.15 0.01 264)`)

## ✨ CSS Animation Classes

- `.neon-glow` - Neon glow effect for buttons
- `.hover-glow` - Glow effect on hover
- `.gradient-text` - Gradient text effect
- `.fade-in-up` - Fade in and slide up animation
- `.float-animation` - Floating animation
- `.shimmer` - Shimmer effect
- `.rotate-animation` - Rotation animation
- `.bounce-animation` - Bounce animation
- `.glow-pulse` - Pulsing glow effect
- `.card-hover` - Card hover effect

## 🔐 Authentication

The website uses Manus OAuth for authentication. Users can:
- Sign in with Manus account
- Access protected routes and features
- Manage their profile and preferences

## 📧 Contact Information

- **Email**: danverseai@outlook.com
- **Instagram**: @danverse.creative

## 🚀 Deployment

The website is ready for deployment on any Node.js hosting platform:

1. Build the project: `pnpm build`
2. Deploy to your hosting provider
3. Set environment variables on your hosting platform
4. Run database migrations on production database

## 📝 License

All rights reserved © 2025 DANVERSE. All rights reserved.

## 👨‍💻 Development Team

- **Creative Director**: DANVERSE Team
- **Development**: Built with Manus AI Platform

## 🎯 Future Enhancements

- [ ] 3D Hexagon asset for homepage
- [ ] 3D Service Representation for About page
- [ ] Contact form with email integration
- [ ] Analytics tracking
- [ ] Blog section
- [ ] Client portfolio showcase
- [ ] Video integration
- [ ] Live chat support

## 📞 Support

For support and inquiries, please contact: danverseai@outlook.com

---

**Built with ❤️ using Manus AI Platform**
