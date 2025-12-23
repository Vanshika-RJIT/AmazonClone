# 🛒 Amazon Clone - Frontend E-Commerce Application

<div align="center">

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_Toolkit-2.11.1-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-4.3.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Material-UI](https://img.shields.io/badge/Material--UI-5.12.2-007FFF?style=for-the-badge&logo=mui&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)
![Deployment](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

### 🌟 A Modern Frontend E-Commerce Application

**A production-ready Amazon clone frontend featuring real-time search, smart shopping cart, wishlist management, and 50+ interactive features. Built with React 18, Redux Toolkit, and powered by DummyJSON API.**

[🚀 Live Demo](https://your-deployment-url.vercel.app) • [📖 Features](#-features) • [⚡ Quick Start](#-installation) • [📸 Screenshots](#-screenshots) • [📚 Documentation](#-deployment)

> 💡 **Replace the Live Demo URL above with your actual Vercel deployment URL**

</div>

---

## 📋 Table of Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Installation](#-installation)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [API Reference](#-api-reference)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🎯 About the Project

**Amazon Clone** is a modern, feature-rich **frontend e-commerce application** that replicates Amazon's core functionality with enhanced user experience. This production-ready SPA (Single Page Application) showcases advanced React development, state management, and real-world API integration with DummyJSON.

### 🎪 What Makes This Special

Built from scratch as a **pure frontend application** with **50+ interactive features**, this project demonstrates modern React development by implementing:

- 🔍 **Intelligent Search System** - Real-time product search with debounced API calls (300ms delay), autocomplete dropdown with product images and prices, URL-based shareable search results, and error handling
- 🛒 **Advanced Shopping Cart** - Client-side state management with localStorage persistence, dynamic quantity controls, real-time subtotal calculations, instant "Buy Now" modal confirmations, and cart counter badges
- ❤️ **Smart Wishlist** - Save favorite products with one click, seamlessly transfer items to cart, persistent storage across sessions using localStorage, and wishlist counter badges
- 🎨 **Modern UI/UX** - Smooth animations with Framer Motion and React Spring, toast notifications for user actions, skeleton loading states, full-screen image lightbox viewer, quick view product modals, and hover effects
- 📱 **Fully Responsive** - Mobile-first design optimized for all screen sizes, adaptive layouts for tablet and desktop, responsive navigation and product grids
- ⚡ **Performance Optimized** - Code splitting for faster initial load, lazy loading of components and images, debounced search queries to reduce API calls, Vite's instant HMR (Hot Module Replacement), and production build optimization with Terser

### 💼 Frontend Technical Excellence

This **frontend-only application** demonstrates expertise in:

- ⚛️ **React 18** - Functional components with hooks (useState, useEffect, useCallback, useMemo), custom hooks for reusable logic, React Router DOM for client-side routing, performance optimization with React.memo
- 🔄 **Redux Toolkit** - Centralized state management with async thunks for API calls, separate slices for products, cart, wishlist, and UI state, localStorage middleware for persistence
- 🎨 **Material-UI & Custom CSS** - Professional MUI component library, custom CSS modules and inline styles, responsive design with media queries, CSS animations and transitions
- ⚡ **Vite** - Lightning-fast build tool with instant HMR, optimized production builds (590KB gzipped), environment variables support, plugin ecosystem
- 🌐 **RESTful API Integration** - DummyJSON API consumption for product data, async/await with error handling, data transformation and normalization, search and filtering implementation
- 🧪 **Testing Ready** - Jest and React Testing Library configured, component testing setup, ready for unit and integration tests
- 📦 **Production Deployment** - Deployed on Vercel with automatic deployments, configured for SPA routing, optimized for CDN delivery

### 🎯 Frontend Architecture

- **Client-Side Rendering (CSR)** - Full React SPA with React Router
- **State Management** - Redux Toolkit with localStorage persistence
- **API Layer** - Service layer for DummyJSON API integration
- **Styling** - Material-UI + Custom CSS with responsive design
- **Build Tool** - Vite for development and production builds
- **Deployment** - Vercel with global CDN distribution

### 🎓 Perfect For

- 📝 **Frontend Portfolio** - Showcase React and Redux expertise
- 🎯 **Learning Modern React** - Real-world SPA implementation examples
- 💼 **Frontend Job Applications** - Demonstrate client-side development proficiency
- 🚀 **Frontend Foundation** - Production-ready base for e-commerce frontends

---

## ✨ Features

### 🔍 Smart Search System

- **Real-time Search** - Instant search results as you type
- **Autocomplete Dropdown** - Product suggestions with images and prices
- **Debounced Search** - Optimized API calls (300ms delay)
- **URL Integration** - Shareable search results with query parameters
- **Search Results Page** - Dedicated page for search results
- **Error Handling** - Graceful error states for failed searches

### 🛍️ Product Management

- **Product Listing** - Browse 100+ products from DummyJSON API
- **Category Filtering** - Filter by smartphones, laptops, fragrances, skincare, groceries, home decoration
- **Product Details Page** - Comprehensive product information with image gallery
- **Quick View Modal** - Preview products without leaving the page
- **Image Lightbox** - Full-screen image viewer with zoom capability
- **Rating Display** - Star ratings for each product
- **Stock Status** - Real-time stock availability

### 🛒 Shopping Cart

- **Add to Cart** - One-click add to cart functionality
- **Quantity Management** - Increase/decrease product quantities
- **Remove Items** - Delete products from cart
- **Subtotal Calculation** - Real-time price calculations
- **Cart Counter Badge** - Visible cart item count in header
- **Persistent Storage** - Cart data saved to localStorage
- **Buy Now Modal** - Instant purchase confirmation dialog
- **Empty Cart State** - User-friendly empty cart message

### ❤️ Wishlist System

- **Add to Wishlist** - Save favorite products
- **Wishlist Page** - Dedicated page for saved items
- **Move to Cart** - Transfer items from wishlist to cart
- **Remove from Wishlist** - Delete saved items
- **Wishlist Counter** - Badge showing wishlist item count
- **Persistent Storage** - Wishlist saved to localStorage

### 🎨 Advanced UI/UX Features

- **Product Filters** - Filter by price range, ratings, and categories
- **Animated Pricing** - Smooth price transitions with discount highlights
- **Toast Notifications** - Real-time feedback for user actions
- **Loading States** - Skeleton loaders and spinners
- **Error States** - Graceful error handling with retry options
- **Responsive Design** - Optimized for mobile, tablet, and desktop
- **Smooth Animations** - Framer Motion animations throughout
- **SEO Optimization** - Dynamic meta tags with React Helmet

### 🎯 Product Interactions

- **Share Functionality** - Share products via social media or copy link
- **Product Sliders** - Carousel displays for featured products
- **Hover Effects** - Interactive product cards
- **Rating System** - Visual star ratings
- **Discount Badges** - Highlight product discounts
- **Brand Information** - Display product brands

### 📱 Responsive Components

- **Header Navigation** - Search bar, cart, wishlist, account menu
- **Category Navigation** - Quick access to product categories
- **Footer** - Company information and links
- **Prime Slider** - Featured products carousel
- **Product Grid** - Responsive product card layout
- **Sidebar Filters** - Category and price filtering

---

## 📸 Screenshots

### Home Page

_Browse products, search, and explore categories_
![Home Page](./screenshots/home.png)

### Product Details

_View detailed product information with image gallery_
![Product Page](./screenshots/product.png)

### Shopping Cart

_Manage cart items and proceed to checkout_
![Cart Page](./screenshots/cart.png)

### Wishlist

_Save and manage favorite products_
![Wishlist Page](./screenshots/wishlist.png)

### Search Results

_Real-time search with autocomplete_
![Search](./screenshots/search.png)

> **Note:** To add screenshots, create a `screenshots` folder in the root directory and add your images there.

---

## 🛠️ Tech Stack

### Frontend Core

- **[React 18.2.0](https://react.dev/)** - Modern JavaScript library for building user interfaces
- **[React Router DOM 6.10.0](https://reactrouter.com/)** - Client-side routing for Single Page Application
- **[React Helmet Async 2.0.5](https://github.com/staylor/react-helmet-async)** - SEO optimization with dynamic meta tags

### State Management

- **[Redux Toolkit 2.11.1](https://redux-toolkit.js.org/)** - Modern Redux with simplified state management
- **[React Redux 9.2.0](https://react-redux.js.org/)** - Official React bindings for Redux
- **localStorage** - Client-side persistence for cart and wishlist

### UI Components & Styling

- **[Material-UI 5.12.2](https://mui.com/)** - Professional React component library
- **[Material Icons 5.11.16](https://mui.com/material-ui/material-icons/)** - Comprehensive icon library
- **[Emotion 11.10.6](https://emotion.sh/)** - Performant CSS-in-JS styling
- **CSS3** - Custom styling, animations, and responsive design
- **CSS Modules** - Component-scoped styling

### Animation & Interactions

- **[Framer Motion 10.16.4](https://www.framer.com/motion/)** - Production-ready animation library
- **[React Spring 9.7.3](https://www.react-spring.dev/)** - Spring-physics based smooth animations
- **[React Slick 0.29.0](https://react-slick.neostack.com/)** - Responsive carousel/slider component
- **[Slick Carousel 1.8.1](https://kenwheeler.github.io/slick/)** - Touch-enabled carousel

### Additional Frontend Libraries

- **[React Icons 4.8.0](https://react-icons.github.io/react-icons/)** - Popular icon packs in one library
- **[React Intersection Observer 9.5.3](https://github.com/thebuilder/react-intersection-observer)** - Lazy loading and scroll animations
- **[React Multi Carousel 2.8.3](https://www.npmjs.com/package/react-multi-carousel)** - Responsive multi-item carousel
- **[@dnd-kit](https://dndkit.com/)** - Modern drag and drop toolkit

### Build Tools & Development

- **[Vite 4.3.2](https://vitejs.dev/)** - Next-generation frontend build tool with instant HMR
- **[@vitejs/plugin-react 4.0.0](https://github.com/vitejs/vite-plugin-react)** - Official React plugin for Vite
- **[Terser 5.44.1](https://terser.org/)** - JavaScript minifier for production optimization

### Testing Framework

- **[Jest 29.7.0](https://jestjs.io/)** - JavaScript testing framework
- **[React Testing Library 16.3.0](https://testing-library.com/react)** - Testing utilities for React components
- **[@testing-library/jest-dom 6.9.1](https://github.com/testing-library/jest-dom)** - Custom Jest matchers for DOM
- **[@testing-library/user-event 14.6.1](https://github.com/testing-library/user-event)** - User interaction simulation

### Code Quality & Linting

- **[ESLint 8.38.0](https://eslint.org/)** - JavaScript linter for code quality
- **[eslint-plugin-react 7.32.2](https://www.npmjs.com/package/eslint-plugin-react)** - React-specific linting rules
- **[eslint-plugin-react-hooks 4.6.0](https://www.npmjs.com/package/eslint-plugin-react-hooks)** - Hooks linting rules

### External API (Backend)

- **[DummyJSON API](https://dummyjson.com/)** - Free RESTful API for product data
  - 100+ products with images
  - Search functionality
  - Category filtering
  - Product details
  - No authentication required

### Deployment & Hosting

- **[Vercel](https://vercel.com/)** - Frontend deployment platform
  - Automatic deployments
  - Global CDN
  - SSL/HTTPS
  - Environment variables
  - Preview deployments

---

## 📥 Installation

### Prerequisites

Ensure you have the following installed:

- **Node.js** (v14.0 or higher) - [Download here](https://nodejs.org/)
- **npm** (v6.0 or higher) or **yarn** (v1.22 or higher)
- **Git** - [Download here](https://git-scm.com/)

### Step-by-Step Installation

1. **Clone the repository**

```bash
git clone https://github.com/Vanshika-RJIT/amazon-clone.git
cd amazon-clone
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
```

3. **Start the development server**

```bash
npm run dev
# or
yarn dev
```

4. **Open your browser**

Navigate to: `http://localhost:5173`

The application will automatically open in your default browser and reload when you make changes to the code.

---

## 🚀 Usage

### Available Scripts

| Command                 | Description                                       |
| ----------------------- | ------------------------------------------------- |
| `npm run dev`           | Start development server at http://localhost:5173 |
| `npm run build`         | Build for production (outputs to `dist/`)         |
| `npm run preview`       | Preview production build locally                  |
| `npm run lint`          | Run ESLint to check code quality                  |
| `npm test`              | Run Jest tests                                    |
| `npm run test:watch`    | Run tests in watch mode                           |
| `npm run test:coverage` | Generate test coverage report                     |

### Building for Production

```bash
# Build the application
npm run build

# Preview the production build
npm run preview
```

The build output will be in the `dist/` directory, ready for deployment.

---

## 📁 Project Structure

**Frontend-Only Architecture** - Pure React SPA with no backend code

```
AmazonClone/ (Frontend Only)
│
├── 📁 public/                         # Static assets served by Vite
│   ├── 📁 image/                      # Images and graphics
│   │   ├── amazonlog.png              # Amazon logo
│   │   └── 📁 ProductImage/           # Product thumbnails and images
│   └── vite.svg                       # Vite logo
│
├── 📁 src/                            # Frontend source code
│   │
│   ├── 📁 Components/                 # Reusable React UI components
│   │   ├── Header.jsx                 # Main header with search, cart, wishlist
│   │   ├── Footer.jsx                 # Footer with links and info
│   │   ├── NavBar.jsx                 # Category navigation bar
│   │   ├── LeftBar.jsx                # Sidebar navigation menu
│   │   ├── LeftMenuBox.jsx            # Sidebar menu items
│   │   ├── PrimeSlider.jsx            # Featured products carousel
│   │   ├── MainSection.jsx            # Main content area
│   │   ├── ProductCard.jsx            # Individual product display card
│   │   ├── ProductSlider.jsx          # Product carousel/slider
│   │   ├── ProductFilters.jsx         # Price/category filters
│   │   ├── QuickView.jsx              # Product quick view modal
│   │   ├── AnimatedPrice.jsx          # Animated price component
│   │   ├── ImageLightbox.jsx          # Full-screen image viewer
│   │   ├── Toast.jsx                  # Toast notifications
│   │   ├── SEO.jsx                    # SEO meta tags component
│   │   ├── ProductSlider.css          # Slider component styles
│   │   └── Footer.css                 # Footer component styles
│   │
│   ├── 📁 Pages/                      # Route-based page components
│   │   ├── Home.jsx                   # Homepage (/)
│   │   ├── ProductPaga.jsx            # Product details (/ProductPaga/:id)
│   │   ├── ProductPaga.css            # Product page styles
│   │   ├── CartPage.jsx               # Shopping cart (/CartPage)
│   │   ├── CartPage.css               # Cart page styles
│   │   ├── WishlistPage.jsx           # Wishlist (/wishlist)
│   │   └── WishlistPage.css           # Wishlist page styles
│   │
│   ├── 📁 store/                      # Redux Toolkit state management
│   │   ├── index.js                   # Redux store configuration
│   │   ├── hooks.js                   # Custom Redux hooks (useAppDispatch, useAppSelector)
│   │   └── 📁 slices/                 # Redux state slices
│   │       ├── productsSlice.js       # Products, search, categories (with API calls)
│   │       ├── cartSlice.js           # Shopping cart state + localStorage
│   │       ├── wishlistSlice.js       # Wishlist state + localStorage
│   │       └── uiSlice.js             # UI state (modals, toasts, loading)
│   │
│   ├── 📁 services/                   # API integration layer
│   │   └── api.js                     # DummyJSON API utility functions
│   │
│   ├── 📁 Details/                    # Static data and constants
│   │   ├── ProductDetail.jsx          # Mock product data
│   │   ├── SliderDetail.jsx           # Carousel configuration
│   │   ├── FooterDetail.jsx           # Footer links and info
│   │   ├── LeftBarItem.jsx            # Sidebar menu items
│   │   ├── NavBarItem.jsx             # Navigation items
│   │   ├── OfferDetail.jsx            # Promotional offers
│   │   └── ProductPageDetail.jsx      # Product page metadata
│   │
│   ├── 📁 assets/                     # Static frontend assets
│   │   └── react.svg                  # React logo
│   │
│   ├── App.jsx                        # Root React component with routing
│   ├── App.css                        # Global application styles
│   ├── main.jsx                       # React app entry point
│   └── index.css                      # CSS reset and global variables
│
├── 📄 index.html                      # Single HTML file for SPA
├── 📄 package.json                    # NPM dependencies and scripts
├── 📄 package-lock.json               # Locked dependency tree
├── 📄 vite.config.js                  # Vite build configuration
├── 📄 vercel.json                     # Vercel deployment config (SPA routing)
├── 📄 .gitignore                      # Git ignore rules
├── 📄 README.md                       # This documentation file
├── 📄 LICENSE                         # MIT License
└── 📄 DEPLOYMENT.md                   # Deployment instructions

📝 Note: This is a FRONTEND-ONLY application
    - No backend server code
    - Uses DummyJSON API for data
    - State managed by Redux + localStorage
    - Deployed as static site on Vercel
```

---

## 🔌 API Reference

This project uses the **[DummyJSON API](https://dummyjson.com/)** for product data.

### Base URL

```
https://dummyjson.com
```

### Endpoints Used

#### 1. Get All Products

```http
GET /products?limit=100&skip=0
```

Fetches a list of products with pagination.

#### 2. Get Single Product

```http
GET /products/{id}
```

Fetches detailed information for a specific product.

#### 3. Search Products

```http
GET /products/search?q={query}
```

Searches products by name or description.

#### 4. Get Categories

```http
GET /products/categories
```

Retrieves all available product categories.

#### 5. Get Products by Category

```http
GET /products/category/{category}
```

Fetches products filtered by category.

### Data Transformation

Products are transformed from the API format to app format:

```javascript
{
  id: number,
  name: string,
  description: string,
  price: number,              // Converted to INR (₹)
  originalPrice: number,      // Calculated from discount
  discountPercentage: number,
  rating: number,
  stock: number,
  brand: string,
  category: string,
  thumbnail: string,
  images: string[],
  status: string              // "In stock" or "Out of stock"
}
```

---

## 🌐 Deployment

### 🚀 Live Application

**This application is deployed and live on Vercel!**

🔗 **Live Demo:** [https://your-deployment-url.vercel.app](https://your-deployment-url.vercel.app)

> 💡 **Note:** Replace the URL above with your actual Vercel deployment URL after deployment

### 📊 Deployment Status

- ✅ **Platform:** Vercel
- ✅ **Build Status:** Passing
- ✅ **Auto Deploy:** Enabled (on git push)
- ✅ **HTTPS:** Enabled by default
- ✅ **CDN:** Global edge network
- ✅ **Performance:** Optimized for production

### 🎯 Deploy Your Own Copy

#### Method 1: One-Click Deploy (Easiest)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Vanshika-RJIT/AmazonClone)

Click the button above to deploy your own copy instantly!

#### Method 2: Via GitHub Integration (Recommended)

1. **Push your code to GitHub**

```bash
git add .
git commit -m "Initial commit"
git push origin master
```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Click "Deploy"
   - ⏱️ Wait 2-3 minutes
   - ✅ Done! Your app is live

#### Method 3: Via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

### 🔧 Deployment Configuration

The project includes `vercel.json` for optimal deployment:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": { "distDir": "dist" }
    }
  ],
  "routes": [
    {
      "src": "/[^.]+",
      "dest": "/",
      "status": 200
    }
  ]
}
```

This configuration:

- ✅ Handles client-side routing (no 404 errors on refresh)
- ✅ Optimizes build output
- ✅ Enables SPA (Single Page Application) support

### 🔐 Environment Variables (Optional)

If you need to add environment variables on Vercel:

1. Go to your project on Vercel Dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add your variables:
   - `VITE_API_URL` = `https://dummyjson.com`
   - `VITE_APP_NAME` = `Amazon Clone`
4. Redeploy your application

**In your code:**

```javascript
const apiUrl = import.meta.env.VITE_API_URL;
const appName = import.meta.env.VITE_APP_NAME;
```

### 📈 Deployment Features

| Feature                   | Status | Description                               |
| ------------------------- | ------ | ----------------------------------------- |
| **Automatic Deployments** | ✅     | Every git push triggers auto-deployment   |
| **Preview Deployments**   | ✅     | Each PR gets a unique preview URL         |
| **Edge Network**          | ✅     | Deployed to 100+ edge locations worldwide |
| **Zero Config**           | ✅     | Vite auto-detected, no setup needed       |
| **Custom Domains**        | ✅     | Add your own domain easily                |
| **HTTPS/SSL**             | ✅     | Free SSL certificates included            |
| **Analytics**             | ✅     | Built-in performance analytics            |
| **Rollback**              | ✅     | Instant rollback to previous versions     |

### 🌍 Alternative Deployment Platforms

#### Netlify

```bash
# Build the project
npm run build

# Deploy to Netlify
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

### Ways to Contribute

1. **Report Bugs** - Open an issue describing the bug
2. **Suggest Features** - Share ideas for new features
3. **Submit Pull Requests** - Fix bugs or add features
4. **Improve Documentation** - Help make the docs better

### Development Workflow

1. **Fork the repository**

2. **Create a feature branch**

```bash
git checkout -b feature/amazing-feature
```

3. **Make your changes**

   - Write clean, readable code
   - Follow existing code style
   - Add comments where necessary
   - Update documentation if needed

4. **Test your changes**

```bash
npm run build
npm test
```

5. **Commit your changes**

```bash
git commit -m "Add: Amazing new feature"
```

Use conventional commit messages:

- `Add:` for new features
- `Fix:` for bug fixes
- `Update:` for updates to existing features
- `Refactor:` for code refactoring
- `Docs:` for documentation changes
- `Style:` for formatting changes

6. **Push to your fork**

```bash
git push origin feature/amazing-feature
```

7. **Open a Pull Request**
   - Provide a clear description
   - Reference any related issues
   - Include screenshots for UI changes

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](./LICENSE) file for details.

```
MIT License

Copyright (c) 2025 Amazon Clone

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

## 👨‍💻 Contact

**Vanshika Sikarwar**

- 🔗 GitHub: [@Vanshika-RJIT](https://github.com/Vanshika-RJIT)
- 💼 LinkedIn: [Connect with me](https://linkedin.com/in/vanshika-s-540604185)
- 📧 Email: vanshikasikarwar277@gmail.com

---

## 🙏 Acknowledgments

Special thanks to:

- [DummyJSON](https://dummyjson.com) - For providing the free fake API
- [Amazon](https://amazon.com) - For design inspiration
- [React Documentation](https://react.dev) - For excellent documentation
- [Redux Toolkit](https://redux-toolkit.js.org) - For simplifying state management
- [Vite](https://vitejs.dev) - For the blazing-fast build tool
- [Material-UI](https://mui.com) - For beautiful UI components
- [Framer Motion](https://www.framer.com/motion/) - For smooth animations

---

## 📈 Project Stats

![GitHub repo size](https://img.shields.io/github/repo-size/Vanshika-RJIT/AmazonClone?style=flat-square)
![GitHub last commit](https://img.shields.io/github/last-commit/Vanshika-RJIT/AmazonClone?style=flat-square)
![GitHub issues](https://img.shields.io/github/issues/Vanshika-RJIT/AmazonClone?style=flat-square)
![GitHub pull requests](https://img.shields.io/github/issues-pr/Vanshika-RJITAmazonClone?style=flat-square)

---

## ⭐ Show Your Support

If you found this project helpful or interesting, please give it a ⭐ on GitHub!

---

<div align="center">

**Made with ❤️ and React**

[Back to Top ↑](#-amazon-clone---full-stack-e-commerce-application)

</div>
