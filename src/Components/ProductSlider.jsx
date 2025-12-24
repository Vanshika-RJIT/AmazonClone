import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import StarIcon from "@mui/icons-material/Star";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useRef, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { addToCart, selectIsInCart } from "../store/slices/cartSlice";
import { toggleWishlist, selectIsInWishlist } from "../store/slices/wishlistSlice";
import { showToast } from "../store/slices/uiSlice";
import QuickView from "./QuickView";

const ProductSlider = ({ title, subtitle, products }) => {
  const sliderRef = useRef(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const settings = {
    infinite: products.length > 5,
    slidesToShow: 6,
    slidesToScroll: 2,
    autoplay: false,
    arrows: false,
    responsive: [
      {
        breakpoint: 1400,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 1100,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 400,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  if (!products || products.length === 0) return null;

  const handleQuickView = (product) => {
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  };

  return (
    <>
      <QuickView
        product={quickViewProduct}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
      />
      <div className="product-section">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        <span className="section-link">{subtitle}</span>
      </div>
      <div className="slider-container">
        <button
          className="nav-btn nav-prev"
          onClick={() => sliderRef.current?.slickPrev()}
        >
          <ChevronLeftIcon />
        </button>
        <Slider ref={sliderRef} {...settings}>
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product}
              onQuickView={handleQuickView}
            />
       ))}  
     </Slider>
        <button
          className="nav-btn nav-next"
          onClick={() => sliderRef.current?.slickNext()}
        >
          <ChevronRightIcon />
        </button>
      </div>

      <style>{`
        .product-section {
          background: white;
          margin: 0 15px 20px;
          padding: 20px;
          border-radius: 4px;
          position: relative;
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 16px;
        }

        .section-title {
          font-size: 21px;
          font-weight: 700;
          color: #0f1111;
        }

        .section-link {
          color: #007185;
          font-size: 14px;
          cursor: pointer;
        }

        .section-link:hover {
          color: #c7511f;
          text-decoration: underline;
        }

        .slider-container {
          position: relative;
          padding: 0 40px;
        }

        .nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: white;
          border: 1px solid #d5d9d9;
          width: 40px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          transition: all 0.2s ease;
          box-shadow: 0 2px 5px rgba(15,17,17,.15);
        }

        .nav-btn:hover {
          background: #f7f7f7;
          border-color: #c7c7c7;
        }

        .nav-btn svg {
          font-size: 32px;
          color: #555;
        }

        .nav-prev {
          left: 0;
          border-radius: 0 4px 4px 0;
        }

        .nav-next {
          right: 0;
          border-radius: 4px 0 0 4px;
        }
      `}</style>
    </div>
    </>
  );
};

const ProductCard = ({ product, onQuickView }) => {
  const dispatch = useDispatch();
  const productId = Number(product.id);
  const inWishlist = useSelector(selectIsInWishlist(productId));
  const inCart = useSelector(selectIsInCart(productId));
  const [isHovered, setIsHovered] = useState(false);

  // Generate rating count once per product (fixes random number changing on hover)
  const ratingCount = useMemo(() => Math.floor(Math.random() * 1000) + 100, [productId]);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({ product: { ...product, id: productId }, quantity: 1 }));
    dispatch(showToast({ message: `${product.name} added to cart!`, type: 'success' }));
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist({ ...product, id: productId }));
    dispatch(showToast({ 
      message: inWishlist ? 'Removed from wishlist' : 'Added to wishlist!', 
      type: inWishlist ? 'info' : 'success' 
    }));
  };

  const handleQuickViewClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView(product);
  };

  return (
    <motion.div 
      className="slider-product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Link to={`/ProductPaga/${product.id}`}>
        <div className="card-image">
          <img src={product.thumbnail} alt={product.name} />
          
          {/* Quick View Button */}
          {isHovered && (
            <motion.button
              className="quick-view-btn"
              onClick={handleQuickViewClick}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <VisibilityIcon />
              Quick View
            </motion.button>
          )}
          
          {/* Action Buttons */}
          <div className="card-actions">
            <button
              className={`action-btn wishlist-btn ${inWishlist ? "active" : ""}`}
              onClick={handleToggleWishlist}
              title={inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
            >
              {inWishlist ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            </button>
            <button
              className={`action-btn cart-btn ${inCart ? "active" : ""}`}
              onClick={handleAddToCart}
              title="Add to Cart"
            >
              <AddShoppingCartIcon />
            </button>
          </div>
          
          {/* Discount Badge */}
          {product.discountPercentage > 0 && (
            <span className="discount-badge">-{product.discountPercentage}%</span>
          )}
        </div>
        
        <div className="card-content">
          <p className="card-name">{product.name}</p>
          
          <div className="card-rating">
            <div className="stars">
              <StarIcon />
              <span>{product.rating?.toFixed(1)}</span>
            </div>
            <span className="rating-count">({ratingCount})</span>
          </div>
          
          <div className="card-price">
            <span className="price-current">₹{product.price?.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="price-original">₹{product.originalPrice?.toLocaleString()}</span>
            )}
      </div>
          
          <div className="card-badges">
            {product.discountPercentage > 10 && <span className="deal-badge">Deal</span>}
            <span className="prime-badge">Prime</span>
      </div>
    </div>
    </Link>

      <style>{`
        .slider-product-card {
          padding: 8px;
        }

        .slider-product-card a {
          text-decoration: none;
          display: block;
        }

        .card-image {
          background: #f7f8f8;
          border-radius: 8px;
          padding: 16px;
          aspect-ratio: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
          position: relative;
          overflow: hidden;
        }

        .slider-product-card:hover .card-image {
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        .card-image img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
          transition: transform 0.3s ease;
        }

        .slider-product-card:hover .card-image img {
          transform: scale(1.05);
        }

        .card-actions {
          position: absolute;
          top: 8px;
          right: 8px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          opacity: 0;
          transition: opacity 0.2s ease;
        }

        .slider-product-card:hover .card-actions {
          opacity: 1;
        }

        .action-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: none;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0,0,0,0.15);
          transition: all 0.2s ease;
        }

        .action-btn:hover {
          transform: scale(1.1);
        }

        .action-btn svg {
          font-size: 18px;
          color: #555;
        }

        .wishlist-btn.active svg {
          color: #cc0c39;
        }

        .cart-btn.active {
          background: #ffd814;
        }

        .discount-badge {
          position: absolute;
          top: 8px;
          left: 8px;
          background: #cc0c39;
          color: white;
          font-size: 12px;
          font-weight: 600;
          padding: 4px 8px;
          border-radius: 4px;
        }

        .card-content {
          padding: 0 4px;
        }

        .card-name {
          font-size: 14px;
          color: #0f1111;
          line-height: 1.35;
          margin-bottom: 4px;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          height: 38px;
        }

        .card-name:hover {
          color: #c7511f;
        }

        .card-rating {
          display: flex;
          align-items: center;
          gap: 4px;
          margin-bottom: 4px;
        }

        .stars {
          display: flex;
          align-items: center;
          gap: 2px;
        }

        .stars svg {
          font-size: 16px;
          color: #de7921;
        }

        .stars span {
          font-size: 13px;
          color: #007185;
          font-weight: 500;
        }

        .rating-count {
          font-size: 12px;
          color: #007185;
        }

        .card-price {
          display: flex;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 6px;
        }

        .price-current {
          font-size: 18px;
          font-weight: 700;
          color: #0f1111;
        }

        .price-original {
          font-size: 13px;
          color: #565959;
          text-decoration: line-through;
        }

        .card-badges {
          display: flex;
          gap: 6px;
        }

        .deal-badge {
          background: #cc0c39;
          color: white;
          font-size: 11px;
          font-weight: 600;
          padding: 2px 6px;
          border-radius: 2px;
        }

        .prime-badge {
          background: #232f3e;
          color: #1a98ff;
          font-size: 11px;
          font-weight: 600;
          padding: 2px 6px;
          border-radius: 2px;
        }

        .quick-view-btn {
          position: absolute;
          bottom: 50%;
          left: 50%;
          transform: translate(-50%, 50%);
          background: rgba(35, 47, 62, 0.95);
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          backdrop-filter: blur(10px);
          z-index: 5;
        }

        .quick-view-btn:hover {
          background: rgba(35, 47, 62, 1);
        }

        .quick-view-btn svg {
          font-size: 18px;
        }
      `}</style>
    </motion.div>
  );
};

export default ProductSlider;
