# NeuroLead - Futuristic 3D Landing Page Design Guide

## Overview

NeuroLead is a cutting-edge AI-powered lead generation platform landing page built with advanced 3D graphics, glassmorphism design, and cyber-minimalism aesthetics.

## Design System

### Color Palette

The design uses a sophisticated cyber-minimalism color scheme optimized for dark mode:

- **Deep Midnight Black** (`oklch(0.08 0 0)`): Primary background - creates the digital void effect
- **Neon Emerald Green** (`oklch(0.55 0.25 150)`): Primary accent - represents AI/neural activity
- **Electric Blue** (`oklch(0.50 0.22 260)`): Secondary accent - complementary energy color
- **Near White** (`oklch(0.95 0 0)`): Text foreground for maximum contrast

### Glassmorphism

All UI elements use frosted glass effect with:
- `backdrop-filter: blur(10px) saturate(180%)`
- Semi-transparent dark backgrounds: `rgba(12, 15, 25, 0.7)`
- Subtle emerald borders with 20-40% opacity

### Typography

- **Font Family**: Geist (sans-serif) for all text
- **Headings**: Bold weight (700) with tracking for impact
- **Body Text**: Regular weight with 1.5-1.6 line-height
- **Minimum font size**: 16px on mobile (prevents iOS zoom)

## Component Architecture

### 3D Scenes (React Three Fiber)

#### NeuralNetwork Component
- Generates a dynamic neural network with 5 layers and 12 nodes per layer
- Auto-rotating mesh with glowing neon emerald particles
- Connected nodes showing data flow
- Performance optimized with proper geometry reuse

#### CrystalCore Component
- Icosahedron-based crystal with glassmorphic properties
- Pulsing scale animation synchronized with physics
- Multi-layered rendering (wireframe + solid + glow)
- Responsive lighting with warm and cool color temperature

#### LeadCard3D Component
- Floating 3D cards with parallax scroll interaction
- Data visualization with progress bars
- HTML overlays rendered in 3D space
- Supports unlimited lead data

### Interactive Components

#### Navigation
- Fixed position with glassmorphic background
- Scroll-aware styling changes
- Mobile hamburger menu with slide-out panel
- Smooth color transitions on primary action

#### ParticleBackground
- Canvas-based particle system
- 50 dynamic particles with physics simulation
- Glowing particle cores with energy connections
- Fade animation system for smooth trails

#### ScrollAnimator
- Intersection Observer API for scroll-triggered animations
- Staggered animation system for multiple elements
- Smooth fade-in and slide-up transitions
- Accessible with reduced motion support

## Animation System

### Keyframe Animations

```css
/* Floating effect for particles */
@keyframes float-up {
  0% { transform: translateY(100vh); opacity: 0; }
  100% { transform: translateY(-100vh); opacity: 0; }
}

/* Glowing pulse for neon effects */
@keyframes glow-pulse {
  0%, 100% { box-shadow: 0px 0px 20px oklch(0.55 0.25 150 / 0.3); }
  50% { box-shadow: 0px 0px 40px oklch(0.55 0.25 150 / 0.6); }
}
```

### Parallax Scrolling

The `useParallaxScroll` hook enables:
- Element translation based on scroll progress
- Configurable speed multiplier (0-1)
- Smooth easing with cubic-bezier timing
- Multi-layer depth effect

## Responsive Design

### Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

### Mobile Optimizations
- Touch targets minimum 44px (11rem)
- Font size minimum 16px to prevent iOS zoom
- Optimized viewport settings in layout.tsx
- Reduced blur effect on mobile (8px vs 10px)

### Accessibility

- All interactive elements have focus states with glow effects
- Reduced motion media query for animation-sensitive users
- Semantic HTML with proper heading hierarchy
- Color contrast ratio > 4.5:1 for WCAG compliance
- ARIA labels on custom components

## Performance Considerations

### 3D Optimization
- Canvas rendered at DPR [1, 2] for balance
- Geometry reuse in mesh components
- Efficient particle system with requestAnimationFrame
- Frustum culling for off-screen elements

### CSS Optimizations
- CSS custom properties for theme consistency
- Hardware-accelerated transforms (translate, scale)
- Backdrop-filter with browser support detection
- Media query targeting to reduce CSS payload

### Code Splitting
- Dynamic imports for 3D components
- Lazy loading for heavy animations
- Tree-shaking friendly exports
- Zero unused CSS with Tailwind

## Sections

### 1. Hero Section
- Full-screen immersive experience
- Central crystal core with parallax mouse tracking
- Animated gradient background with floating particles
- Dual CTA buttons (Start Trial, Watch Demo)
- Scroll indicator with bounce animation

### 2. Features Section
- 6 glassmorphic cards in responsive grid
- Hover animations with glow effects
- Icon-based feature presentation
- Statistics badges per feature
- Gradient background elements

### 3. Leads Showcase
- Sample lead profiles with quality scores
- Status indicators (hot/warm/cold)
- Progress bars for metrics visualization
- Statistics cards (processed leads, conversion rate)
- Call-to-action for lead audit

### 4. Pricing Section
- 3-tier pricing model with featured option
- Glassmorphic cards with dynamic scaling
- Monthly/annual toggle with savings display
- Feature lists with checkmark icons
- FAQ section with Q&A pairs

### 5. Footer
- 4-column layout (brand, product, company, legal)
- Social media links
- Copyright information
- Responsive stack on mobile

## Customization Guide

### Changing Colors
1. Update CSS custom properties in `globals.css`:
```css
:root {
  --primary: oklch(0.55 0.25 150); /* Change hue to modify primary color */
}
```

### Adding New 3D Objects
1. Create new component in `components/3d/`
2. Use Canvas from `@react-three/fiber`
3. Reference existing components for pattern matching
4. Import and place in appropriate section

### Modifying Animations
1. Edit `globals.css` keyframe definitions
2. Apply to elements with class names
3. Adjust duration/timing functions as needed
4. Test with `prefers-reduced-motion` media query

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14.1+
- iOS Safari 14.5+
- Mobile browsers with WebGL support

## Dependencies

- **React 19.2+**: UI framework
- **Next.js 16+**: Server-side rendering
- **Three.js r128+**: 3D graphics
- **@react-three/fiber**: React renderer for Three.js
- **@react-three/drei**: Utilities for 3D scenes
- **Tailwind CSS 4.2+**: Styling
- **Lucide React**: Icon library

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open http://localhost:3000 in browser

4. Customize colors, copy, and content as needed

## Future Enhancements

- WebGL performance profiling dashboard
- Advanced physics interactions with Rapier
- Video background integration
- Morph animations between 3D models
- Real-time data integration with APIs
- Dark/light theme toggle persistence
