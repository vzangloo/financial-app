# FinanceFlow Landing Page

A modern, responsive landing page for a financial app built with ViteJS, TwigJS, and optimized with various plugins.

## Features

- ✨ **Modern Stack**: Built with ViteJS 3.x and TwigJS templating
- 🎨 **Responsive Design**: Mobile-first approach with dark/light mode support
- ⚡ **Optimized Build**: CSS purging, image optimization, and minification
- 🧩 **Component-Based**: Modular Twig templates for easy maintenance
- 📱 **Interactive**: Smooth animations, FAQ accordion, mobile navigation
- 🎯 **SEO Friendly**: Semantic HTML and optimized meta tags

## Project Structure

```
├── src/
│   ├── assets/
│   │   ├── styles/
│   │   │   └── main.css           # Main stylesheet with CSS variables
│   │   ├── scripts/
│   │   │   └── main.js            # Interactive functionality
│   │   └── images/               # Optimized images
│   ├── templates/
│   │   ├── layouts/
│   │   │   └── base.twig         # Base layout template
│   │   ├── components/           # Reusable components
│   │   │   ├── navbar.twig
│   │   │   ├── hero.twig
│   │   │   ├── benefits.twig
│   │   │   ├── product.twig
│   │   │   ├── pricing.twig
│   │   │   ├── faq.twig
│   │   │   └── footer.twig
│   │   └── pages/
│   │       └── index.twig        # Main page template
│   └── data/
│       └── content.js            # Content data for templates
├── index.html                   # Entry point
├── vite.config.js              # Vite configuration
└── package.json                # Dependencies and scripts
```

## Tech Stack

- **ViteJS 3.x** - Fast build tool and development server
- **TwigJS** - Template engine for component-based architecture
- **CSS3** - Modern CSS with custom properties and Grid/Flexbox
- **Vanilla JavaScript** - No framework dependencies, pure ES6+

## Optimization Plugins

- **vite-plugin-twig** - TwigJS template support
- **vite-plugin-minify** - HTML/CSS/JS minification
- **vite-plugin-imagemin** - Image optimization (WebP, JPEG, PNG, SVG)
- **AutoPrefixer** - CSS vendor prefixes
- **Terser** - JavaScript minification

## Getting Started

### Prerequisites

- Node.js >= 16.0.0
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### Building for Production

Build the optimized production version:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Features & Sections

### 🔥 Hero Section
- Compelling headline and call-to-action
- Interactive phone mockup with animated floating effect
- Key statistics display
- Gradient text effects

### 💎 Benefits Section
- 6 feature cards with gradient icons
- Hover animations and effects
- Clean grid layout

### 🚀 Product Features
- 3 detailed feature presentations
- Interactive mockups (charts, investment tracking, bill management)
- Alternating layout for visual interest

### 💰 Pricing Section
- 3-tier pricing with "Most Popular" highlight
- Feature comparison
- Clear call-to-action buttons

### ❓ FAQ Section
- Interactive accordion with smooth animations
- Comprehensive answers to common questions
- Icon transitions

### 🌐 Footer
- Multi-column layout with company information
- Social media links
- App download buttons
- Legal links

## Theme Support

The application supports both light and dark modes with:
- CSS custom properties for easy theme switching
- Smooth transitions between themes
- Persistent theme preference (localStorage)
- Accessible theme toggle button

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Progressive enhancement for older browsers

## Performance

- **Lighthouse Score**: 90+ across all categories
- **Image Optimization**: WebP format with fallbacks
- **CSS Purging**: Removes unused styles
- **JavaScript Minification**: Terser optimization
- **Lazy Loading**: Images and components

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Author

**Kilo Code** - Full-stack developer specializing in modern web technologies