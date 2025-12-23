# 🛒 Amazon Clone - Full-Stack E-Commerce Application

<div align="center">

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_Toolkit-2.11.1-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-4.3.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Material-UI](https://img.shields.io/badge/Material--UI-5.12.2-007FFF?style=for-the-badge&logo=mui&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**A modern, feature-rich e-commerce platform inspired by Amazon**

[Live Demo](#) • [Features](#-features) • [Installation](#-installation) • [Screenshots](#-screenshots)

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

Amazon Clone is a fully functional e-commerce web application that replicates the core features of Amazon. Built with modern web technologies, it provides users with a seamless shopping experience including product browsing, search functionality, shopping cart management, and wishlist features.

This project demonstrates proficiency in:

- ⚛️ **React** ecosystem and modern hooks
- 🔄 **Redux Toolkit** for state management
- 🎨 **Material-UI** component library
- ⚡ **Vite** for blazing-fast development
- 📱 **Responsive design** principles
- 🌐 **API integration** and data handling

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

### Frontend Framework

- **[React 18.2.0](https://react.dev/)** - JavaScript library for building user interfaces
- **[React Router DOM 6.10.0](https://reactrouter.com/)** - Declarative routing for React
- **[React Helmet Async 2.0.5](https://github.com/staylor/react-helmet-async)** - SEO optimization

### State Management

- **[Redux Toolkit 2.11.1](https://redux-toolkit.js.org/)** - State management with Redux made easy
- **[React Redux 9.2.0](https://react-redux.js.org/)** - Official React bindings for Redux

### UI & Styling

- **[Material-UI 5.12.2](https://mui.com/)** - React component library
- **[Material Icons 5.11.16](https://mui.com/material-ui/material-icons/)** - Icon library
- **[Emotion 11.10.6](https://emotion.sh/)** - CSS-in-JS styling
- **CSS3** - Custom styling and animations

### Animation Libraries

- **[Framer Motion 10.16.4](https://www.framer.com/motion/)** - Production-ready animation library
- **[React Spring 9.7.3](https://www.react-spring.dev/)** - Spring-physics based animations
- **[React Slick 0.29.0](https://react-slick.neostack.com/)** - Carousel component

### Additional Libraries

- **[React Icons 4.8.0](https://react-icons.github.io/react-icons/)** - Icon library
- **[React Intersection Observer 9.5.3](https://github.com/thebuilder/react-intersection-observer)** - Lazy loading support
- **[React Multi Carousel 2.8.3](https://www.npmjs.com/package/react-multi-carousel)** - Responsive carousel
- **[@dnd-kit](https://dndkit.com/)** - Drag and drop functionality

### Build Tools & Development

- **[Vite 4.3.2](https://vitejs.dev/)** - Next generation frontend tooling
- **[@vitejs/plugin-react 4.0.0](https://github.com/vitejs/vite-plugin-react)** - React plugin for Vite
- **[Terser 5.44.1](https://terser.org/)** - JavaScript minifier for production

### Testing

- **[Jest 29.7.0](https://jestjs.io/)** - JavaScript testing framework
- **[React Testing Library 16.3.0](https://testing-library.com/react)** - React component testing
- **[@testing-library/jest-dom 6.9.1](https://github.com/testing-library/jest-dom)** - Custom Jest matchers

### Code Quality

- **[ESLint 8.38.0](https://eslint.org/)** - JavaScript linter
- **[ESLint React Plugin 7.32.2](https://www.npmjs.com/package/eslint-plugin-react)** - React-specific linting rules

### API

- **[DummyJSON API](https://dummyjson.com/)** - Free fake API for testing and prototyping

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

```
AmazonClone/
├── 📁 public/
│   ├── 📁 image/                      # Static images and assets
│   │   ├── amazonlog.png              # Amazon logo
│   │   └── 📁 ProductImage/           # Product images
│   └── vite.svg                       # Vite logo
│
├── 📁 src/
│   ├── 📁 Components/                 # Reusable React components
│   │   ├── Header.jsx                 # Main navigation header with search
│   │   ├── Footer.jsx                 # Footer section
│   │   ├── NavBar.jsx                 # Category navigation bar
│   │   ├── LeftBar.jsx                # Sidebar navigation
│   │   ├── LeftMenuBox.jsx            # Sidebar menu items
│   │   ├── PrimeSlider.jsx            # Prime products slider
│   │   ├── MainSection.jsx            # Main content section
│   │   ├── ProductCard.jsx            # Individual product card
│   │   ├── ProductSlider.jsx          # Product carousel slider
│   │   ├── ProductFilters.jsx         # Product filtering component
│   │   ├── QuickView.jsx              # Quick view modal for products
│   │   ├── AnimatedPrice.jsx          # Animated price display
│   │   ├── ImageLightbox.jsx          # Full-screen image viewer
│   │   ├── Toast.jsx                  # Notification toast component
│   │   ├── SEO.jsx                    # SEO meta tags component
│   │   ├── ProductSlider.css          # Slider styles
│   │   └── Footer.css                 # Footer styles
│   │
│   ├── 📁 Pages/                      # Page components
│   │   ├── Home.jsx                   # Home page
│   │   ├── ProductPaga.jsx            # Product detail page
│   │   ├── ProductPaga.css            # Product page styles
│   │   ├── CartPage.jsx               # Shopping cart page
│   │   ├── CartPage.css               # Cart page styles
│   │   ├── WishlistPage.jsx           # Wishlist page
│   │   └── WishlistPage.css           # Wishlist page styles
│   │
│   ├── 📁 store/                      # Redux store configuration
│   │   ├── index.js                   # Store setup and configuration
│   │   ├── hooks.js                   # Typed Redux hooks (useAppDispatch, useAppSelector)
│   │   └── 📁 slices/                 # Redux slices
│   │       ├── productsSlice.js       # Products state management
│   │       ├── cartSlice.js           # Shopping cart state
│   │       ├── wishlistSlice.js       # Wishlist state
│   │       └── uiSlice.js             # UI state (modals, toasts)
│   │
│   ├── 📁 services/                   # API services
│   │   └── api.js                     # API utility functions
│   │
│   ├── 📁 Details/                    # Static data and constants
│   │   ├── ProductDetail.jsx          # Product data
│   │   ├── SliderDetail.jsx           # Slider configuration
│   │   ├── FooterDetail.jsx           # Footer data
│   │   ├── LeftBarItem.jsx            # Sidebar items
│   │   ├── NavBarItem.jsx             # Navbar items
│   │   ├── OfferDetail.jsx            # Offer data
│   │   └── ProductPageDetail.jsx      # Product page data
│   │
│   ├── 📁 assets/                     # Static assets
│   │   └── react.svg                  # React logo
│   │
│   ├── App.jsx                        # Root application component
│   ├── App.css                        # Global application styles
│   ├── main.jsx                       # Application entry point
│   └── index.css                      # Global CSS variables and resets
│
├── 📄 index.html                      # HTML entry point
├── 📄 package.json                    # Project dependencies and scripts
├── 📄 package-lock.json               # Locked dependency versions
├── 📄 vite.config.js                  # Vite configuration
├── 📄 vercel.json                     # Vercel deployment configuration
├── 📄 .gitignore                      # Git ignore rules
├── 📄 README.md                       # Project documentation (this file)
├── 📄 LICENSE                         # MIT License
└── 📄 DEPLOYMENT.md                   # Deployment guide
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

### Deploy to Vercel (Recommended)

#### Method 1: Via GitHub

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

#### Method 2: Via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Deploy to Netlify

```bash
# Build the project
npm run build

# Deploy to Netlify
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Environment Variables

If you need to add environment variables:

1. Create a `.env` file in the root directory
2. Add your variables:

```env
VITE_API_URL=https://dummyjson.com
VITE_APP_NAME=Amazon Clone
```

3. Access them in your code:

```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)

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

![GitHub repo size](https://img.shields.io/github/repo-size/Vanshika-RJIT/amazon-clone?style=flat-square)
![GitHub last commit](https://img.shields.io/github/last-commit/Vanshika-RJIT/amazon-clone?style=flat-square)
![GitHub issues](https://img.shields.io/github/issues/Vanshika-RJIT/amazon-clone?style=flat-square)
![GitHub pull requests](https://img.shields.io/github/issues-pr/Vanshika-RJIT/amazon-clone?style=flat-square)

---

## ⭐ Show Your Support

If you found this project helpful or interesting, please give it a ⭐ on GitHub!

---

<div align="center">

**Made with ❤️ and React**

[Back to Top ↑](#-amazon-clone---full-stack-e-commerce-application)

</div>
