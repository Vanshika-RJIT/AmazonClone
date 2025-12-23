import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import ProductSlider from "./ProductSlider";
import ProductFilters from "./ProductFilters";
import { useSearchParams } from "react-router-dom";
import {
  selectAllProducts,
  selectProductsLoading,
  selectProductsError,
  selectSearchQuery,
  searchProducts,
  fetchProducts,
} from "../store/slices/productsSlice";

const MainSection = () => {
  const dispatch = useDispatch();
  const products = useSelector(selectAllProducts);
  const loading = useSelector(selectProductsLoading);
  const error = useSelector(selectProductsError);
  const searchQueryState = useSelector(selectSearchQuery);
  
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search");
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    if (searchQuery) {
      dispatch(searchProducts(searchQuery));
    } else if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [searchQuery, dispatch]);

  useEffect(() => {
    setFilteredProducts(products);
  }, [products]);

  const handleFilterChange = (filtered) => {
    setFilteredProducts(filtered);
  };

  // Group products by category
  const smartphones = filteredProducts.filter((p) => p.category === "smartphones");
  const laptops = filteredProducts.filter((p) => p.category === "laptops");
  const fragrances = filteredProducts.filter((p) => p.category === "fragrances");
  const skincare = filteredProducts.filter((p) => p.category === "skincare");
  const groceries = filteredProducts.filter((p) => p.category === "groceries");
  const homeDecoration = filteredProducts.filter((p) => p.category === "home-decoration");

  // Featured products for cards
  const featuredCategories = [
    { title: "Smartphones", products: smartphones.slice(0, 4) },
    { title: "Laptops", products: laptops.slice(0, 4) },
    { title: "Fragrances", products: fragrances.slice(0, 4) },
    { title: "Skincare", products: skincare.slice(0, 4) },
  ];

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return <ErrorState message={error} />;
  }

  return (
    <main className="main-section">
      {/* Product Filters */}
      {products.length > 0 && (
        <ProductFilters 
          products={products} 
          onFilterChange={handleFilterChange}
        />
      )}

      {/* Search Results */}
      {(searchQuery || searchQueryState) && (
        <div className="search-results-header">
          <h2>
            {filteredProducts.length > 0
              ? `Results for "${searchQuery || searchQueryState}"`
              : `No results for "${searchQuery || searchQueryState}"`}
          </h2>
          <p>{filteredProducts.length} products found</p>
        </div>
      )}

      {/* Product Cards Grid - Row 1 */}
      <div className="products-row">
        {featuredCategories.map((category, index) => (
          <FeaturedCard
            key={index}
            title={category.title}
            products={category.products}
          />
        ))}
        </div>

      {/* Product Sliders */}
      {smartphones.length > 0 && (
        <ProductSlider title="Smartphones" subtitle="View all" products={smartphones} />
      )}
      
      {laptops.length > 0 && (
        <ProductSlider title="Laptops & Computers" subtitle="Shop now" products={laptops} />
      )}
      
      {fragrances.length > 0 && (
        <ProductSlider title="Fragrances" subtitle="Explore" products={fragrances} />
      )}
      
      {skincare.length > 0 && (
        <ProductSlider title="Skincare Products" subtitle="See all" products={skincare} />
      )}

      {groceries.length > 0 && (
        <ProductSlider title="Groceries" subtitle="Shop essentials" products={groceries} />
      )}

      {homeDecoration.length > 0 && (
        <ProductSlider title="Home Decoration" subtitle="Decorate your space" products={homeDecoration} />
      )}

      <style>{`
        .main-section {
          max-width: 1500px;
          margin: 0 auto;
          padding-bottom: 40px;
        }

        .products-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
          padding: 15px;
          margin-top: -130px;
          position: relative;
          z-index: 10;
        }

        .search-results-header {
          background: white;
          padding: 20px;
          margin: 15px;
          border-radius: 4px;
          margin-top: -130px;
          position: relative;
          z-index: 10;
        }

        .search-results-header h2 {
          font-size: 24px;
          color: #0f1111;
          margin-bottom: 4px;
        }

        .search-results-header p {
          font-size: 14px;
          color: #565959;
        }

        .search-results-header + .products-row {
          margin-top: 0;
        }

        @media (max-width: 1200px) {
          .products-row {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .products-row {
            grid-template-columns: 1fr;
            margin-top: -80px;
          }
        }

        @media (max-width: 480px) {
          .products-row {
            padding: 10px;
            gap: 10px;
          }
        }
      `}</style>
    </main>
  );
};

// Featured Card Component
const FeaturedCard = ({ title, products }) => {
  if (!products || products.length === 0) return null;

  return (
    <div className="featured-card">
      <h2 className="featured-title">{title}</h2>
      <div className="featured-grid">
        {products.map((product) => (
          <a
            key={product.id}
            href={`/ProductPaga/${product.id}`}
            className="featured-item"
          >
            <div className="featured-image">
              <img src={product.thumbnail} alt={product.name} />
            </div>
            <p className="featured-name">{product.name}</p>
          </a>
        ))}
      </div>
      <a href="#" className="featured-link">See all offers</a>

      <style>{`
        .featured-card {
          background: white;
          padding: 20px;
          border-radius: 4px;
          transition: box-shadow 0.3s ease;
        }

        .featured-card:hover {
          box-shadow: 0 4px 16px rgba(0,0,0,0.12);
        }

        .featured-title {
          font-size: 21px;
          font-weight: 700;
          color: #0f1111;
          margin-bottom: 16px;
        }

        .featured-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          margin-bottom: 16px;
        }

        .featured-item {
          text-decoration: none;
          transition: transform 0.2s ease;
        }

        .featured-item:hover {
          transform: translateY(-4px);
        }

        .featured-image {
          background: #f7f8f8;
          border-radius: 8px;
          padding: 12px;
          aspect-ratio: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 8px;
        }

        .featured-image img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }

        .featured-name {
          font-size: 12px;
          color: #0f1111;
          text-align: center;
          line-height: 1.3;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }

        .featured-link {
          color: #007185;
          font-size: 13px;
          text-decoration: none;
        }

        .featured-link:hover {
          color: #c7511f;
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
};

// Loading State
const LoadingState = () => (
  <div className="loading-container">
    <div className="loading-hero"></div>
    <div className="loading-grid">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="loading-card">
          <div className="loading-title"></div>
          <div className="loading-images"></div>
        </div>
      ))}
    </div>
    <style>{`
      .loading-container {
        max-width: 1500px;
        margin: 0 auto;
        padding: 15px;
      }

      .loading-hero {
        height: 400px;
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: shimmer 1.5s infinite;
        margin-bottom: 20px;
      }

      .loading-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 15px;
      }

      .loading-card {
        background: white;
        padding: 20px;
        border-radius: 4px;
        height: 400px;
      }

      .loading-title {
        height: 24px;
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: shimmer 1.5s infinite;
        border-radius: 4px;
        margin-bottom: 20px;
      }

      .loading-images {
        height: 300px;
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: shimmer 1.5s infinite;
        border-radius: 8px;
      }

      @keyframes shimmer {
        0% { background-position: -200% 0; }
        100% { background-position: 200% 0; }
      }

      @media (max-width: 992px) {
        .loading-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (max-width: 600px) {
        .loading-grid {
          grid-template-columns: 1fr;
        }
      }
    `}</style>
  </div>
);

// Error State
const ErrorState = ({ message }) => (
  <div className="error-container">
    <div className="error-content">
      <h2>Oops! Something went wrong</h2>
      <p>{message}</p>
      <button onClick={() => window.location.reload()}>Try Again</button>
    </div>
    <style>{`
      .error-container {
        max-width: 1500px;
        margin: 0 auto;
        padding: 100px 20px;
        text-align: center;
      }

      .error-content h2 {
        font-size: 24px;
        color: #0f1111;
        margin-bottom: 12px;
      }

      .error-content p {
        color: #565959;
        margin-bottom: 20px;
      }

      .error-content button {
        background: #ffd814;
        border: none;
        padding: 12px 24px;
        border-radius: 20px;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
      }

      .error-content button:hover {
        background: #f7ca00;
      }
    `}</style>
  </div>
);

export default MainSection;
