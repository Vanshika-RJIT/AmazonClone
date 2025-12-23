import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import StarIcon from "@mui/icons-material/Star";
import FavoriteIcon from "@mui/icons-material/Favorite";
import "./WishlistPage.css";
import { selectWishlistItems, removeFromWishlist } from "../store/slices/wishlistSlice";
import { addToCart } from "../store/slices/cartSlice";
import { showToast } from "../store/slices/uiSlice";

const WishlistPage = () => {
  const dispatch = useDispatch();
  const wishlist = useSelector(selectWishlistItems);

  const handleMoveToCart = (product) => {
    dispatch(addToCart({ product, quantity: 1 }));
    dispatch(removeFromWishlist(product.id));
    dispatch(showToast({ message: `${product.name} moved to cart!`, type: 'success' }));
  };

  const handleRemove = (productId, productName) => {
    dispatch(removeFromWishlist(productId));
    dispatch(showToast({ message: `${productName} removed from wishlist`, type: 'info' }));
  };

  return (
    <div className="wishlist-page">
      <div className="wishlist-container">
        <div className="wishlist-header">
          <FavoriteIcon className="header-icon" />
          <h1>Your Wishlist</h1>
          {wishlist.length > 0 && (
            <span className="item-count">{wishlist.length} items</span>
          )}
        </div>

        {wishlist.length > 0 ? (
          <div className="wishlist-grid">
            {wishlist.map((product) => (
              <WishlistItem
                key={product.id}
                product={product}
                onRemove={handleRemove}
                onMoveToCart={handleMoveToCart}
              />
            ))}
          </div>
        ) : (
          <EmptyWishlist />
        )}
      </div>
    </div>
  );
};

const WishlistItem = ({ product, onRemove, onMoveToCart }) => {
  return (
    <div className="wishlist-item">
      <Link to={`/ProductPaga/${product.id}`} className="item-image">
        <img src={product.thumbnail} alt={product.name} />
        {product.discountPercentage > 0 && (
          <span className="discount-badge">-{product.discountPercentage}%</span>
        )}
      </Link>

      <div className="item-details">
        <Link to={`/ProductPaga/${product.id}`}>
          <h3 className="item-name">{product.name}</h3>
        </Link>

        {product.brand && <p className="item-brand">{product.brand}</p>}

        <div className="item-rating">
          <StarIcon />
          <span>{product.rating?.toFixed(1)}</span>
        </div>

        <div className="item-price">
          <span className="current-price">₹{product.price?.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="original-price">
              ₹{product.originalPrice?.toLocaleString()}
            </span>
          )}
        </div>

        <p className={`item-stock ${product.stock > 0 ? "in-stock" : "out-stock"}`}>
          {product.stock > 0 ? `In Stock (${product.stock} available)` : "Out of Stock"}
        </p>

        <div className="item-actions">
          <button
            className="btn-add-cart"
            onClick={() => onMoveToCart(product)}
            disabled={product.stock === 0}
          >
            <AddShoppingCartIcon />
            Move to Cart
          </button>
          <button className="btn-remove" onClick={() => onRemove(product.id, product.name)}>
            <DeleteOutlineIcon />
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

const EmptyWishlist = () => {
  return (
    <div className="empty-wishlist">
      <div className="empty-icon">
        <FavoriteIcon />
      </div>
      <h2>Your Wishlist is Empty</h2>
      <p>
        Save items you love by clicking the heart icon on any product. 
        They&apos;ll be waiting for you here!
      </p>
      <Link to="/">
        <button className="btn-continue">Continue Shopping</button>
      </Link>
    </div>
  );
};

export default WishlistPage;
