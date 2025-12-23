import "./CartPage.css";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import StarIcon from "@mui/icons-material/Star";
import {
  selectCartItems,
  selectCartTotal,
  selectCartCount,
  selectCartSavings,
  removeFromCart,
  updateQuantity,
  clearCart,
} from "../store/slices/cartSlice";
import { showToast } from "../store/slices/uiSlice";

const CartPage = () => {
  const dispatch = useDispatch();
  const cart = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);
  const cartCount = useSelector(selectCartCount);
  const cartSavings = useSelector(selectCartSavings);
  const [showCheckoutModal, setShowCheckoutModal] = React.useState(false);

  const handleClearCart = () => {
    dispatch(clearCart());
    dispatch(showToast({ message: 'Cart cleared!', type: 'info' }));
  };

  const handleProceedToBuy = () => {
    setShowCheckoutModal(true);
  };

  const handleConfirmOrder = () => {
    dispatch(showToast({ 
      message: `Order placed successfully! Total: ₹${cartTotal.toLocaleString()}`, 
      type: 'success' 
    }));
    setShowCheckoutModal(false);
    // Simulate order placement
    setTimeout(() => {
      dispatch(clearCart());
      dispatch(showToast({ 
        message: 'Thank you for your purchase! Order confirmation sent to your email.', 
        type: 'success' 
      }));
    }, 1500);
  };

  return (
    <div className="cart-page">
      <div className="cart-container">
        {/* Main Cart Section */}
        <div className="cart-main">
          {cart.length > 0 ? (
            <>
              <div className="cart-header">
                <h1>Shopping Cart</h1>
                <button className="clear-cart-btn" onClick={handleClearCart}>
                  Clear Cart
                </button>
              </div>
              <div className="cart-subheader">
                <span>Price</span>
              </div>
              <div className="cart-divider"></div>

              {/* Cart Items */}
              <div className="cart-items">
                {cart.map((product) => (
                  <CartItem key={product.id} product={product} />
                ))}
        </div>

              <div className="cart-divider"></div>

              {/* Subtotal */}
              <div className="cart-subtotal">
          <span>
                  Subtotal ({cartCount}{" "}
                  {cartCount === 1 ? "item" : "items"}):
                </span>
                <span className="subtotal-price">
                  ₹{cartTotal.toLocaleString()}
          </span>
              </div>
            </>
          ) : (
            <EmptyCart />
          )}
        </div>

        {/* Checkout Sidebar */}
        {cart.length > 0 && (
          <div className="cart-sidebar">
            <div className="checkout-box">
              <div className="free-delivery-notice">
                <VerifiedUserOutlinedIcon className="check-icon" />
                <span>
                  Your order is eligible for <strong>FREE Delivery</strong>.
                  Select this option at checkout.
                </span>
              </div>

              <div className="checkout-subtotal">
                <span>
                  Subtotal ({cartCount}{" "}
                  {cartCount === 1 ? "item" : "items"}):
                </span>
                <span className="amount">
                  ₹{cartTotal.toLocaleString()}
                </span>
              </div>

              <div className="savings-info">
                <span>Your Savings:</span>
                <span className="savings-amount">
                  ₹{Math.round(cartSavings).toLocaleString()}
                </span>
              </div>

              <label className="gift-option">
                <input type="checkbox" />
                <span>This order contains a gift</span>
              </label>

              <button className="checkout-btn" onClick={handleProceedToBuy}>Proceed to Buy</button>

              {/* Checkout Modal */}
              {showCheckoutModal && (
                <div className="modal-overlay" onClick={() => setShowCheckoutModal(false)}>
                  <div className="checkout-modal" onClick={(e) => e.stopPropagation()}>
                    <div className="modal-header">
                      <h2>Order Summary</h2>
                      <button className="modal-close-btn" onClick={() => setShowCheckoutModal(false)}>×</button>
                    </div>
                    
                    <div className="order-summary">
                      <div className="summary-row">
                        <span>Items ({cartCount}):</span>
                        <span>₹{cartTotal.toLocaleString()}</span>
                      </div>
                      <div className="summary-row">
                        <span>Delivery:</span>
                        <span className="free-text">FREE</span>
                      </div>
                      <div className="summary-row savings-row">
                        <span>Your Savings:</span>
                        <span className="savings-text">-₹{Math.round(cartSavings).toLocaleString()}</span>
                      </div>
                      <div className="summary-divider"></div>
                      <div className="summary-row total-row">
                        <span>Order Total:</span>
                        <span>₹{cartTotal.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="delivery-estimate">
                      <div className="estimate-icon">🚚</div>
                      <div>
                        <strong>Estimated Delivery</strong>
                        <p>Tomorrow, {new Date(Date.now() + 86400000).toLocaleDateString('en-IN', { 
                          weekday: 'long', 
                          month: 'long', 
                          day: 'numeric' 
                        })}</p>
                      </div>
                    </div>

                    <div className="payment-options">
                      <h3>Payment Method</h3>
                      <div className="payment-methods">
                        <label className="payment-option">
                          <input type="radio" name="payment" defaultChecked />
                          <div className="payment-details">
                            <strong>💳 Credit/Debit Card</strong>
                            <span>Visa, Mastercard, Amex</span>
                          </div>
                        </label>
                        <label className="payment-option">
                          <input type="radio" name="payment" />
                          <div className="payment-details">
                            <strong>📱 UPI</strong>
                            <span>PhonePe, Google Pay, Paytm</span>
                          </div>
                        </label>
                        <label className="payment-option">
                          <input type="radio" name="payment" />
                          <div className="payment-details">
                            <strong>💵 Cash on Delivery</strong>
                            <span>Pay when you receive</span>
                          </div>
                        </label>
                      </div>
                    </div>

                    <div className="modal-actions">
                      <button className="btn-cancel" onClick={() => setShowCheckoutModal(false)}>
                        Cancel
                      </button>
                      <button className="btn-place-order" onClick={handleConfirmOrder}>
                        Place Order
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="emi-option">
                <span>EMI Available</span>
                <span className="emi-link">Details</span>
              </div>
            </div>

            {/* Additional Info */}
            <div className="cart-info-box">
              <h4>Shopping with Confidence</h4>
              <ul>
                <li>
                  <LocalShippingOutlinedIcon />
                  Free & Fast Delivery
                </li>
                <li>
                  <VerifiedUserOutlinedIcon />
                  Secure Payment Options
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const CartItem = ({ product }) => {
  const dispatch = useDispatch();

  const price = product.price || 0;
  const quantity = product.quantity || 1;
  const originalPrice = product.originalPrice || Math.round(price * 1.2);
  const discount = Math.round(((originalPrice - price) / originalPrice) * 100);

  const incrementQuantity = () => {
    dispatch(updateQuantity({ productId: product.id, quantity: quantity + 1 }));
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      dispatch(updateQuantity({ productId: product.id, quantity: quantity - 1 }));
    }
  };

  const handleRemove = () => {
    dispatch(removeFromCart(product.id));
    dispatch(showToast({ message: `${product.name} removed from cart`, type: 'info' }));
  };

  // Get image URL - handle both API products and legacy products
  const imageUrl = product.thumbnail || 
    (product.image ? `./image/ProductImage/${product.image}` : '');

  return (
    <div className="cart-item">
      <div className="item-checkbox">
        <input type="checkbox" defaultChecked />
      </div>

      <div className="item-image">
        <Link to={`/ProductPaga/${product.id}`}>
          <img src={imageUrl} alt={product.name} />
        </Link>
      </div>

      <div className="item-details">
        <Link to={`/ProductPaga/${product.id}`}>
          <h3 className="item-name">{product.name}</h3>
        </Link>

        {product.brand && <p className="item-brand">Brand: {product.brand}</p>}

        <p className="item-stock in-stock">{product.status || "In Stock"}</p>

        <p className="item-shipping">
          <LocalShippingOutlinedIcon />
          Eligible for FREE Shipping
        </p>

        {product.rating && (
          <div className="item-rating">
            <StarIcon />
            <span>{product.rating?.toFixed(1)}</span>
          </div>
        )}

        <div className="item-actions">
          {/* Quantity Controls */}
          <div className="quantity-control">
            <button
              className="qty-btn"
              onClick={decrementQuantity}
              disabled={quantity <= 1}
            >
              <RemoveIcon />
            </button>
            <span className="qty-value">{quantity}</span>
            <button className="qty-btn" onClick={incrementQuantity}>
              <AddIcon />
            </button>
          </div>

          <span className="action-divider">|</span>

          <button
            className="action-link delete"
            onClick={handleRemove}
          >
            <DeleteOutlineIcon />
            Delete
          </button>

          <span className="action-divider">|</span>

          <button className="action-link">Save for later</button>
        </div>
      </div>

      <div className="item-price">
        <span className="current-price">
          ₹{(price * quantity).toLocaleString()}
        </span>
        <span className="original-price">
          ₹{(originalPrice * quantity).toLocaleString()}
        </span>
        <span className="discount">{discount}% off</span>
        {quantity > 1 && (
          <span className="per-item">₹{price.toLocaleString()} each</span>
        )}
      </div>
    </div>
  );
};

const EmptyCart = () => {
  return (
    <div className="empty-cart">
      <div className="empty-cart-icon">
        <ShoppingCartOutlinedIcon />
      </div>
      <h2>Your Amazon Cart is empty</h2>
      <p>
        Your shopping cart is waiting. Give it purpose – fill it with groceries,
        clothing, household supplies, electronics, and more.
      </p>
      <p className="signin-text">
        Continue shopping on the{" "}
        <Link to="/">Amazon.in homepage</Link>, learn about{" "}
        <span className="link">today&apos;s deals</span>, or visit your{" "}
        <Link to="/wishlist" className="link">Wish List</Link>.
      </p>
      <div className="empty-cart-actions">
        <Link to="/">
          <button className="btn-continue">Continue Shopping</button>
        </Link>
        <Link to="/wishlist">
          <button className="btn-signin">View Wishlist</button>
        </Link>
      </div>
    </div>
  );
};

export default CartPage;
