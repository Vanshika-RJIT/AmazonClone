// API Service - Fetch products from DummyJSON API
const BASE_URL = "https://dummyjson.com";

// Fetch all products
export const fetchAllProducts = async (limit = 30, skip = 0) => {
  try {
    const response = await fetch(
      `${BASE_URL}/products?limit=${limit}&skip=${skip}`
    );
    const data = await response.json();
    return data.products;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

// Fetch products by category
export const fetchProductsByCategory = async (category) => {
  try {
    const response = await fetch(`${BASE_URL}/products/category/${category}`);
    const data = await response.json();
    return data.products;
  } catch (error) {
    console.error("Error fetching category products:", error);
    return [];
  }
};

// Fetch single product
export const fetchProductById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
};

// Search products
export const searchProducts = async (query) => {
  try {
    const response = await fetch(`${BASE_URL}/products/search?q=${query}`);
    const data = await response.json();
    return data.products;
  } catch (error) {
    console.error("Error searching products:", error);
    return [];
  }
};

// Fetch all categories
export const fetchCategories = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products/categories`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
};

// Transform API product to our format
export const transformProduct = (product) => ({
  id: product.id,
  name: product.title,
  description: product.description,
  price: Math.round(product.price * 83), // Convert USD to INR approx
  originalPrice: Math.round(product.price * 83 * (1 + product.discountPercentage / 100)),
  discountPercentage: Math.round(product.discountPercentage),
  rating: product.rating,
  stock: product.stock,
  brand: product.brand,
  category: product.category,
  thumbnail: product.thumbnail,
  images: product.images,
  status: product.stock > 0 ? "In stock" : "Out of stock",
});



