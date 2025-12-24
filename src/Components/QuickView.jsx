import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CloseIcon from '@mui/icons-material/Close';
import StarIcon from '@mui/icons-material/Star';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { Link } from 'react-router-dom';
import { addToCart } from '../store/slices/cartSlice';
import { toggleWishlist, selectIsInWishlist } from '../store/slices/wishlistSlice';
import { showToast } from '../store/slices/uiSlice';

const QuickView = ({ product, isOpen, onClose }) => {
  const dispatch = useDispatch();
  const inWishlist = useSelector(selectIsInWishlist(product?.id));

  // Generate review count once per product (fixes random number changing)
  const reviewCount = useMemo(() => Math.floor(Math.random() * 5000 + 500), [product?.id]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!product) return null;

  const handleAddToCart = () => {
    dispatch(addToCart({ product, quantity: 1 }));
    dispatch(showToast({ message: `${product.name} added to cart!`, type: 'success' }));
  };

  const handleToggleWishlist = () => {
    dispatch(toggleWishlist(product));
    dispatch(showToast({
      message: inWishlist ? 'Removed from wishlist' : 'Added to wishlist!',
      type: inWishlist ? 'info' : 'success'
    }));
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="quickview-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleOverlayClick}
        >
          <motion.div
            className="quickview-modal"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="quickview-close" onClick={onClose}>
              <CloseIcon />
            </button>

            <div className="quickview-content">
              <div className="quickview-image">
                <motion.img
                  src={product.thumbnail || product.images?.[0]}
                  alt={product.name}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                />
                {product.discountPercentage > 0 && (
                  <motion.div
                    className="quickview-badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                  >
                    -{product.discountPercentage}%
                  </motion.div>
                )}
              </div>

              <div className="quickview-details">
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {product.name}
                </motion.h2>

                {product.brand && (
                  <motion.p
                    className="quickview-brand"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.25 }}
                  >
                    Brand: {product.brand}
                  </motion.p>
                )}

                <motion.div
                  className="quickview-rating"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <StarIcon />
                  <span>{product.rating?.toFixed(1)}</span>
                  <span className="rating-count">({reviewCount} reviews)</span>
                </motion.div>

                <motion.div
                  className="quickview-price"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.35, type: 'spring' }}
                >
                  <span className="current">₹{product.price?.toLocaleString()}</span>
                  {product.originalPrice && (
                    <span className="original">₹{product.originalPrice?.toLocaleString()}</span>
                  )}
                </motion.div>

                <motion.p
                  className="quickview-description"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  {product.description}
                </motion.p>

                <motion.p
                  className={`quickview-stock ${product.stock > 0 ? 'in-stock' : 'out'}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.45 }}
                >
                  {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                </motion.p>

                <motion.div
                  className="quickview-actions"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.button
                    className="btn-add-cart"
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ShoppingCartIcon />
                    Add to Cart
                  </motion.button>

                  <motion.button
                    className={`btn-wishlist ${inWishlist ? 'active' : ''}`}
                    onClick={handleToggleWishlist}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {inWishlist ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                  </motion.button>

                  <Link to={`/ProductPaga/${product.id}`}>
                    <motion.button
                      className="btn-view-full"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      View Full Details
                    </motion.button>
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>

          <style>{`
            .quickview-overlay {
              position: fixed;
              inset: 0;
              background: rgba(0, 0, 0, 0.75);
              display: flex;
              align-items: center;
              justify-content: center;
              z-index: 10000;
              padding: 20px;
              backdrop-filter: blur(4px);
            }

            .quickview-modal {
              background: white;
              border-radius: 16px;
              max-width: 900px;
              width: 100%;
              max-height: 90vh;
              overflow-y: auto;
              position: relative;
              box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            }

            .quickview-close {
              position: absolute;
              top: 16px;
              right: 16px;
              background: white;
              border: none;
              width: 40px;
              height: 40px;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              cursor: pointer;
              z-index: 10;
              box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
              transition: all 0.2s;
            }

            .quickview-close:hover {
              background: #f0f0f0;
              transform: rotate(90deg);
            }

            .quickview-close svg {
              font-size: 24px;
              color: #333;
            }

            .quickview-content {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 40px;
              padding: 40px;
            }

            .quickview-image {
              position: relative;
              background: #f7f8f8;
              border-radius: 12px;
              padding: 30px;
              display: flex;
              align-items: center;
              justify-content: center;
              min-height: 400px;
            }

            .quickview-image img {
              max-width: 100%;
              max-height: 400px;
              object-fit: contain;
            }

            .quickview-badge {
              position: absolute;
              top: 20px;
              left: 20px;
              background: #cc0c39;
              color: white;
              padding: 8px 16px;
              border-radius: 8px;
              font-weight: 700;
              font-size: 16px;
            }

            .quickview-details {
              display: flex;
              flex-direction: column;
              gap: 16px;
            }

            .quickview-details h2 {
              font-size: 28px;
              font-weight: 700;
              color: #0f1111;
              line-height: 1.3;
            }

            .quickview-brand {
              color: #007185;
              font-size: 15px;
              font-weight: 500;
            }

            .quickview-rating {
              display: flex;
              align-items: center;
              gap: 6px;
            }

            .quickview-rating svg {
              color: #ffa41c;
              font-size: 20px;
            }

            .quickview-rating span:first-of-type {
              font-size: 16px;
              font-weight: 600;
              color: #0f1111;
            }

            .quickview-rating .rating-count {
              font-size: 14px;
              color: #007185;
            }

            .quickview-price {
              display: flex;
              align-items: baseline;
              gap: 12px;
            }

            .quickview-price .current {
              font-size: 32px;
              font-weight: 700;
              color: #b12704;
            }

            .quickview-price .original {
              font-size: 18px;
              color: #565959;
              text-decoration: line-through;
            }

            .quickview-description {
              color: #0f1111;
              line-height: 1.6;
              font-size: 15px;
            }

            .quickview-stock {
              font-size: 16px;
              font-weight: 600;
            }

            .quickview-stock.in-stock {
              color: #067d62;
            }

            .quickview-stock.out {
              color: #b12704;
            }

            .quickview-actions {
              display: flex;
              gap: 12px;
              flex-wrap: wrap;
              margin-top: 8px;
            }

            .quickview-actions button,
            .quickview-actions a button {
              padding: 12px 24px;
              border-radius: 8px;
              font-size: 15px;
              font-weight: 600;
              cursor: pointer;
              border: none;
              transition: all 0.2s;
              display: flex;
              align-items: center;
              gap: 8px;
            }

            .btn-add-cart {
              background: #ffd814;
              color: #0f1111;
              flex: 1;
            }

            .btn-add-cart:hover {
              background: #f7ca00;
            }

            .btn-add-cart:disabled {
              background: #ddd;
              cursor: not-allowed;
              opacity: 0.6;
            }

            .btn-wishlist {
              background: white;
              border: 2px solid #d5d9d9 !important;
              color: #0f1111;
              padding: 12px !important;
            }

            .btn-wishlist.active {
              background: #fef2f2;
              border-color: #cc0c39 !important;
              color: #cc0c39;
            }

            .btn-wishlist:hover {
              background: #f7f7f7;
            }

            .btn-view-full {
              background: #232f3e;
              color: white;
              flex: 1;
            }

            .btn-view-full:hover {
              background: #37475a;
            }

            @media (max-width: 768px) {
              .quickview-content {
                grid-template-columns: 1fr;
                gap: 24px;
                padding: 24px;
              }

              .quickview-image {
                min-height: 300px;
              }

              .quickview-details h2 {
                font-size: 22px;
              }

              .quickview-price .current {
                font-size: 26px;
              }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default QuickView;


