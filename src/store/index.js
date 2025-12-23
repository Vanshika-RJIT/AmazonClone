import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './slices/productsSlice';
import cartReducer from './slices/cartSlice';
import wishlistReducer from './slices/wishlistSlice';
import uiReducer from './slices/uiSlice';

// Load state from localStorage
const loadState = () => {
  try {
    const cart = localStorage.getItem('amazonCart');
    const wishlist = localStorage.getItem('amazonWishlist');
    return {
      cart: {
        items: cart ? JSON.parse(cart) : [],
      },
      wishlist: {
        items: wishlist ? JSON.parse(wishlist) : [],
      },
    };
  } catch (err) {
    return undefined;
  }
};

// Save state to localStorage
const saveState = (state) => {
  try {
    localStorage.setItem('amazonCart', JSON.stringify(state.cart.items));
    localStorage.setItem('amazonWishlist', JSON.stringify(state.wishlist.items));
  } catch (err) {
    console.error('Could not save state', err);
  }
};

// Throttle function to prevent too many localStorage writes
const throttle = (func, limit) => {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

const preloadedState = loadState();

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    ui: uiReducer,
  },
  preloadedState,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

// Subscribe to store changes and save to localStorage (throttled)
store.subscribe(
  throttle(() => {
    saveState(store.getState());
  }, 1000)
);

export default store;

