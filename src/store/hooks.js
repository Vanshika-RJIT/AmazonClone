import { useDispatch, useSelector } from 'react-redux';
import { useCallback, useMemo } from 'react';
import {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  selectCartItems,
  selectCartCount,
  selectCartTotal,
  selectCartSavings,
  selectIsInCart,
  selectCartItemQuantity,
} from './slices/cartSlice';
import {
  addToWishlist,
  removeFromWishlist,
  toggleWishlist,
  moveToCart as moveToCartAction,
  selectWishlistItems,
  selectWishlistCount,
  selectIsInWishlist,
} from './slices/wishlistSlice';
import {
  fetchProducts,
  fetchProductById,
  searchProducts,
  fetchProductsByCategory,
  selectAllProducts,
  selectCurrentProduct,
  selectProductsLoading,
  selectProductsError,
  selectProductsByCategory as selectByCategory,
} from './slices/productsSlice';
import {
  openSidebar,
  closeSidebar,
  showToast,
  hideToast,
  selectSidebarOpen,
  selectToast,
} from './slices/uiSlice';

// Custom typed hooks
export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;

// Products hooks
export const useProducts = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectAllProducts);
  const loading = useAppSelector(selectProductsLoading);
  const error = useAppSelector(selectProductsError);

  const loadProducts = useCallback(
    (options) => dispatch(fetchProducts(options)),
    [dispatch]
  );

  const search = useCallback(
    (query) => dispatch(searchProducts(query)),
    [dispatch]
  );

  const loadByCategory = useCallback(
    (category) => dispatch(fetchProductsByCategory(category)),
    [dispatch]
  );

  return {
    products,
    loading,
    error,
    loadProducts,
    search,
    loadByCategory,
  };
};

export const useProduct = (id) => {
  const dispatch = useAppDispatch();
  const product = useAppSelector(selectCurrentProduct);
  const loading = useAppSelector(selectProductsLoading);
  const error = useAppSelector(selectProductsError);

  const loadProduct = useCallback(
    () => dispatch(fetchProductById(id)),
    [dispatch, id]
  );

  return { product, loading, error, loadProduct };
};

// Cart hooks
export const useCart = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const count = useAppSelector(selectCartCount);
  const total = useAppSelector(selectCartTotal);
  const savings = useAppSelector(selectCartSavings);
  const toast = useToast();

  const add = useCallback(
    (product, quantity = 1) => {
      dispatch(addToCart({ product, quantity }));
      toast.success(`${product.name} added to cart!`);
    },
    [dispatch, toast]
  );

  const remove = useCallback(
    (productId) => {
      dispatch(removeFromCart(productId));
      toast.info('Item removed from cart');
    },
    [dispatch, toast]
  );

  const update = useCallback(
    (productId, quantity) => {
      dispatch(updateQuantity({ productId, quantity }));
    },
    [dispatch]
  );

  const clear = useCallback(() => {
    dispatch(clearCart());
    toast.info('Cart cleared');
  }, [dispatch, toast]);

  const isInCart = useCallback(
    (productId) => items.some((item) => item.id === productId),
    [items]
  );

  const getQuantity = useCallback(
    (productId) => {
      const item = items.find((item) => item.id === productId);
      return item ? item.quantity : 0;
    },
    [items]
  );

  return {
    items,
    count,
    total,
    savings,
    add,
    remove,
    update,
    clear,
    isInCart,
    getQuantity,
  };
};

// Wishlist hooks
export const useWishlist = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectWishlistItems);
  const count = useAppSelector(selectWishlistCount);
  const toast = useToast();
  const cart = useCart();

  const add = useCallback(
    (product) => {
      dispatch(addToWishlist(product));
      toast.success(`${product.name} added to wishlist!`);
    },
    [dispatch, toast]
  );

  const remove = useCallback(
    (productId) => {
      dispatch(removeFromWishlist(productId));
      toast.info('Removed from wishlist');
    },
    [dispatch, toast]
  );

  const toggle = useCallback(
    (product) => {
      const isIn = items.some((item) => item.id === product.id);
      dispatch(toggleWishlist(product));
      if (isIn) {
        toast.info('Removed from wishlist');
      } else {
        toast.success(`${product.name} added to wishlist!`);
      }
    },
    [dispatch, items, toast]
  );

  const moveToCart = useCallback(
    (product) => {
      cart.add(product);
      dispatch(moveToCartAction(product.id));
    },
    [dispatch, cart]
  );

  const isInWishlist = useCallback(
    (productId) => items.some((item) => item.id === productId),
    [items]
  );

  return {
    items,
    count,
    add,
    remove,
    toggle,
    moveToCart,
    isInWishlist,
  };
};

// UI hooks
export const useSidebar = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector(selectSidebarOpen);

  const open = useCallback(() => dispatch(openSidebar()), [dispatch]);
  const close = useCallback(() => dispatch(closeSidebar()), [dispatch]);

  return { isOpen, open, close };
};

export const useToast = () => {
  const dispatch = useAppDispatch();
  const toast = useAppSelector(selectToast);

  const show = useCallback(
    (message, type = 'info') => {
      dispatch(showToast({ message, type }));
      setTimeout(() => dispatch(hideToast()), 3000);
    },
    [dispatch]
  );

  const success = useCallback((message) => show(message, 'success'), [show]);
  const error = useCallback((message) => show(message, 'error'), [show]);
  const info = useCallback((message) => show(message, 'info'), [show]);
  const warning = useCallback((message) => show(message, 'warning'), [show]);
  const hide = useCallback(() => dispatch(hideToast()), [dispatch]);

  return { toast, show, success, error, info, warning, hide };
};

