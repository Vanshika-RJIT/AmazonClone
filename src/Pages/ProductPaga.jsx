import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./ProductPaga.css";
import StarIcon from "@mui/icons-material/Star";
import StarHalfIcon from "@mui/icons-material/StarHalf";
import StarOutlineIcon from "@mui/icons-material/StarOutline";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import CachedOutlinedIcon from "@mui/icons-material/CachedOutlined";
import PaymentOutlinedIcon from "@mui/icons-material/PaymentOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShareIcon from "@mui/icons-material/Share";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import { Link, useParams } from "react-router-dom";
import { addToCart, selectIsInCart } from "../store/slices/cartSlice";
import { toggleWishlist, selectIsInWishlist } from "../store/slices/wishlistSlice";
import { fetchProductById, selectCurrentProduct, selectProductsLoading, selectProductsError, clearCurrentProduct } from "../store/slices/productsSlice";
import { showToast } from "../store/slices/uiSlice";

const ProductPaga = () => {
  const dispatch = useDispatch();
 const { id } = useParams();
  const productId = Number(id);

  const product = useSelector(selectCurrentProduct);
  const loading = useSelector(selectProductsLoading);
  const error = useSelector(selectProductsError);
  const inWishlist = useSelector(selectIsInWishlist(productId));
  const inCart = useSelector(selectIsInCart(productId));

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showBuyNowModal, setShowBuyNowModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  // Generate rating count once per product (fixes random number changing on hover)
  const ratingCount = useMemo(() => Math.floor(Math.random() * 10000 + 1000), [productId]);

  useEffect(() => {
    dispatch(fetchProductById(productId));

    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [dispatch, productId]);

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart({ product: { ...product, id: productId }, quantity }));
      dispatch(showToast({ message: `${product.name} added to cart!`, type: 'success' }));
    }
  };

  const handleBuyNow = () => {
    if (product) {
      dispatch(addToCart({ product: { ...product, id: productId }, quantity }));
      setShowBuyNowModal(true);
    }
  };

  const proceedToCheckout = () => {
    setShowBuyNowModal(false);
    window.location.href = "/CartPage";
  };

  const handleShare = () => {
    setShowShareModal(true);
  };

  const copyToClipboard = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      setCopySuccess(true);
      dispatch(showToast({ message: 'Link copied to clipboard!', type: 'success' }));
      setTimeout(() => setCopySuccess(false), 2000);
    });
  };

  const shareViaEmail = () => {
    const subject = encodeURIComponent(`Check out ${product.name}`);
    const body = encodeURIComponent(`I found this amazing product: ${product.name}\n\nPrice: ₹${product.price}\n\nCheck it out: ${window.location.href}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const shareViaWhatsApp = () => {
    const text = encodeURIComponent(`Check out ${product.name} for ₹${product.price}\n${window.location.href}`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const shareViaTwitter = () => {
    const text = encodeURIComponent(`Check out ${product.name} for ₹${product.price}`);
    const url = encodeURIComponent(window.location.href);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
  };

  const shareViaFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
  };

  const handleToggleWishlist = () => {
    if (product) {
      dispatch(toggleWishlist({ ...product, id: productId }));
      dispatch(showToast({
        message: inWishlist ? 'Removed from wishlist' : 'Added to wishlist!',
        type: inWishlist ? 'info' : 'success'
      }));
    }
  };

  const handleImageZoom = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePosition({ x, y });
  };

  // Render stars based on rating
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<StarIcon key={`full-${i}`} className="star-icon filled" />);
    }
    if (hasHalfStar) {
      stars.push(<StarHalfIcon key="half" className="star-icon filled" />);
    }
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<StarOutlineIcon key={`empty-${i}`} className="star-icon" />);
    }
    return stars;
  };

  if (loading) {
    return <LoadingState />;
  }

  if (error || !product) {
    return <ProductNotFound />;
  }

  const images = product.images || [product.thumbnail];
  const savings = product.originalPrice ? product.originalPrice - product.price : 0;

  return (
    <div className="product-page">
      {/* Breadcrumb */}
      <nav className="breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>{product.category}</span>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <div className="product-container">
        {/* Left: Image Gallery */}
        <div className="product-gallery">
          <div className="thumbnail-list">
            {images.map((img, index) => (
              <div
                key={index}
                className={`thumbnail ${selectedImage === index ? "active" : ""}`}
                onClick={() => setSelectedImage(index)}
                onMouseEnter={() => setSelectedImage(index)}
              >
                <img src={img} alt={`${product.name} - ${index + 1}`} />
        </div>
            ))}
          </div>
          <div
            className={`main-image ${isZoomed ? "zoomed" : ""}`}
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
            onMouseMove={handleImageZoom}
          >
            <img
              src={images[selectedImage]}
              alt={product.name}
              style={
                isZoomed
                  ? {
                    transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`,
                  }
                  : {}
              }
            />
            {product.discountPercentage > 0 && (
              <span className="discount-badge">-{product.discountPercentage}% OFF</span>
            )}
          </div>
        </div>

        {/* Middle: Product Details */}
        <div className="product-details">
          <h1 className="product-title">{product.name}</h1>

          <div className="product-meta">
            <span className="brand">
              Visit the <a href="#">{product.brand}</a> Store
                </span>
                </div>

          <div className="rating-section">
            <div className="stars">{renderStars(product.rating)}</div>
            <span className="rating-value">{product.rating?.toFixed(1)}</span>
            <span className="rating-count">
              {ratingCount.toLocaleString()} ratings
            </span>
                </div>

          <div className="price-section">
            {product.discountPercentage > 0 && (
              <span className="discount-percent">-{product.discountPercentage}%</span>
            )}
            <span className="price-symbol">₹</span>
            <span className="price-value">{product.price?.toLocaleString()}</span>
              </div>

          {product.originalPrice && (
            <div className="mrp-section">
              <span>M.R.P.: </span>
              <span className="mrp-value">₹{product.originalPrice?.toLocaleString()}</span>
              {savings > 0 && (
                <span className="savings">You save: ₹{savings.toLocaleString()}</span>
              )}
            </div>
          )}

          <div className="prime-badge-large">
            <span className="prime-text">prime</span>
            <span className="prime-delivery">FREE Delivery</span>
                </div>
              
          {/* Delivery Features */}
          <div className="delivery-features">
            <div className="feature">
              <LocalShippingOutlinedIcon />
              <div>
                <strong>Free Delivery</strong>
                <p>On orders over ₹499</p>
              </div>
            </div>
            <div className="feature">
              <CachedOutlinedIcon />
              <div>
                <strong>7 Day Replacement</strong>
                <p>If product is damaged</p>
              </div>
            </div>
            <div className="feature">
              <VerifiedUserOutlinedIcon />
              <div>
                <strong>1 Year Warranty</strong>
                <p>Manufacturer warranty</p>
              </div>
            </div>
            <div className="feature">
              <PaymentOutlinedIcon />
              <div>
                <strong>Pay on Delivery</strong>
                <p>Cash/Card/UPI</p>
              </div>
            </div>
          </div>

          {/* About this item */}
          <div className="about-section">
            <h3>About this item</h3>
            <p>{product.description}</p>
          </div>
        </div>

        {/* Right: Buy Box */}
        <div className="buy-box">
          <div className="buy-box-content">
            <div className="price-box">
              <span className="price-symbol">₹</span>
              <span className="price-value">{product.price?.toLocaleString()}</span>
            </div>

            <div className="delivery-info">
              <LocalShippingOutlinedIcon />
              <div>
                <span className="free-delivery">FREE delivery</span>
                <span className="delivery-date">
                  {" "}
                  <strong>Tomorrow</strong>
                </span>
                <p className="delivery-time">Order within 12 hrs 30 mins</p>
              </div>
            </div>

            <div className="location-info">
              <LocationOnOutlinedIcon />
              <a href="#">Deliver to India</a>
            </div>

            <p className={`stock-status ${product.stock > 0 ? "in-stock" : "out-of-stock"}`}>
              {product.stock > 0 ? "In Stock" : "Out of Stock"}
            </p>

            {/* Quantity Selector */}
            <div className="quantity-selector">
              <span>Qty:</span>
              <div className="quantity-controls">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <RemoveIcon />
                </button>
                <span className="quantity-value">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(10, quantity + 1))}
                  disabled={quantity >= 10}
                >
                  <AddIcon />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <button
              className={`btn-add-cart ${inCart ? 'in-cart' : ''}`}
              onClick={handleAddToCart}
            >
              {inCart ? 'Add More' : 'Add to Cart'}
            </button>
            <button className="btn-buy-now" onClick={handleBuyNow}>
              Buy Now
            </button>

            {/* Buy Now Modal */}
            {showBuyNowModal && (
              <div className="modal-overlay" onClick={() => setShowBuyNowModal(false)}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                  <h2>Proceed to Checkout?</h2>
                  <div className="modal-product-info">
                    <img src={product.thumbnail} alt={product.name} />
                    <div>
                      <p className="modal-product-name">{product.name}</p>
                      <p className="modal-product-price">₹{(product.price * quantity).toLocaleString()}</p>
                      <p className="modal-product-qty">Quantity: {quantity}</p>
                    </div>
                  </div>
                  <div className="modal-actions">
                    <button className="btn-modal-cancel" onClick={() => setShowBuyNowModal(false)}>
                      Continue Shopping
                    </button>
                    <button className="btn-modal-confirm" onClick={proceedToCheckout}>
                      Go to Cart
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Wishlist & Share */}
            <div className="secondary-actions">
              <button
                className={`btn-wishlist ${inWishlist ? "active" : ""}`}
                onClick={handleToggleWishlist}
              >
                {inWishlist ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                {inWishlist ? "In Wishlist" : "Add to Wishlist"}
              </button>
              <button className="btn-share" onClick={handleShare}>
                <ShareIcon />
                Share
              </button>

              {/* Share Modal */}
              {showShareModal && (
                <div className="modal-overlay" onClick={() => setShowShareModal(false)}>
                  <div className="modal-content share-modal" onClick={(e) => e.stopPropagation()}>
                    <h2>Share this product</h2>
                    <div className="share-options">
                      <button className="share-btn copy-btn" onClick={copyToClipboard}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                        </svg>
                        <span>{copySuccess ? 'Copied!' : 'Copy Link'}</span>
                      </button>
                      
                      <button className="share-btn whatsapp-btn" onClick={shareViaWhatsApp}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                        </svg>
                        <span>WhatsApp</span>
                      </button>
                      
                      <button className="share-btn facebook-btn" onClick={shareViaFacebook}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                        <span>Facebook</span>
                      </button>
                      
                      <button className="share-btn twitter-btn" onClick={shareViaTwitter}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                        </svg>
                        <span>Twitter</span>
                      </button>
                      
                      <button className="share-btn email-btn" onClick={shareViaEmail}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                        </svg>
                        <span>Email</span>
                      </button>
                    </div>
                    <button className="btn-modal-close" onClick={() => setShowShareModal(false)}>
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Secure Transaction */}
            <div className="secure-transaction">
              <VerifiedUserOutlinedIcon />
              <span>Secure transaction</span>
            </div>

            <div className="seller-info">
              <div className="seller-row">
                <span>Sold by</span>
                <a href="#">Amazon Seller</a>
              </div>
              <div className="seller-row">
                <span>Fulfilled by</span>
                <strong>Amazon</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Loading State Component
const LoadingState = () => (
  <div className="product-page">
    <div className="loading-skeleton">
      <div className="skeleton-gallery">
        <div className="skeleton-thumbnails">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton-thumb"></div>
          ))}
        </div>
        <div className="skeleton-main-image"></div>
      </div>
      <div className="skeleton-details">
        <div className="skeleton-title"></div>
        <div className="skeleton-rating"></div>
        <div className="skeleton-price"></div>
        <div className="skeleton-description"></div>
      </div>
      <div className="skeleton-buybox">
        <div className="skeleton-price"></div>
        <div className="skeleton-button"></div>
        <div className="skeleton-button"></div>
      </div>
            </div>
    <style>{`
      .loading-skeleton {
        display: grid;
        grid-template-columns: 450px 1fr 300px;
        gap: 30px;
        padding: 20px;
        max-width: 1500px;
        margin: 0 auto;
      }

      .skeleton-gallery {
        display: flex;
        gap: 16px;
      }

      .skeleton-thumbnails {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .skeleton-thumb {
        width: 60px;
        height: 60px;
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: shimmer 1.5s infinite;
        border-radius: 4px;
      }

      .skeleton-main-image {
        flex: 1;
        aspect-ratio: 1;
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: shimmer 1.5s infinite;
        border-radius: 8px;
      }

      .skeleton-details {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .skeleton-title {
        height: 32px;
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: shimmer 1.5s infinite;
        border-radius: 4px;
        width: 80%;
      }

      .skeleton-rating {
        height: 24px;
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: shimmer 1.5s infinite;
        border-radius: 4px;
        width: 200px;
      }

      .skeleton-price {
        height: 40px;
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: shimmer 1.5s infinite;
        border-radius: 4px;
        width: 150px;
      }

      .skeleton-description {
        height: 100px;
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: shimmer 1.5s infinite;
        border-radius: 4px;
      }

      .skeleton-buybox {
        display: flex;
        flex-direction: column;
        gap: 16px;
        padding: 20px;
        background: #f7f8f8;
        border-radius: 8px;
        height: fit-content;
      }

      .skeleton-button {
        height: 40px;
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: shimmer 1.5s infinite;
        border-radius: 20px;
      }

      @keyframes shimmer {
        0% { background-position: -200% 0; }
        100% { background-position: 200% 0; }
      }

      @media (max-width: 1200px) {
        .loading-skeleton {
          grid-template-columns: 1fr 1fr;
        }
        .skeleton-buybox {
          grid-column: span 2;
        }
      }

      @media (max-width: 768px) {
        .loading-skeleton {
          grid-template-columns: 1fr;
        }
        .skeleton-buybox {
          grid-column: span 1;
        }
      }
    `}</style>
        </div>
);

const ProductNotFound = () => (
  <div className="product-page">
    <div className="not-found-container">
      <h2>Product Not Found</h2>
      <p>The product you are looking for does not exist or has been removed.</p>
      <Link to="/">
        <button className="btn-home">Back to Homepage</button>
      </Link>
        </div>   
    <style>{`
      .not-found-container {
        text-align: center;
        padding: 180px 20px;
        max-width: 500px;
        margin: 0 auto;
      }
      .not-found-container h2 {
        font-size: 28px;
        color: #0f1111;
        margin-bottom: 12px;
      }
      .not-found-container p {
        color: #565959;
        margin-bottom: 24px;
      }
      .btn-home {
        background: #ffd814;
        border: none;
        padding: 12px 32px;
        border-radius: 20px;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
      }
      .btn-home:hover {
        background: #f7ca00;
      }
    `}</style>
  </div>
);

export default ProductPaga;
