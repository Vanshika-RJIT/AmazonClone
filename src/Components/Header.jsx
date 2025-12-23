import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import NavBar from "./NavBar";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { Link, useNavigate } from "react-router-dom";
import { selectCartCount } from "../store/slices/cartSlice";
import { selectWishlistCount } from "../store/slices/wishlistSlice";
import { searchProducts, fetchProducts, setSearchQuery } from "../store/slices/productsSlice";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartCount = useSelector(selectCartCount);
  const wishlistCount = useSelector(selectWishlistCount);
  
  const [searchQuery, setSearchQueryLocal] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const searchRef = useRef(null);

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Debounced search for dropdown
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (searchQuery.length > 1) {
        setIsSearching(true);
        try {
          const response = await fetch(
            `https://dummyjson.com/products/search?q=${encodeURIComponent(searchQuery)}`
          );
          if (!response.ok) throw new Error('Search failed');
          const data = await response.json();
          const results = data.products.slice(0, 8).map((p) => ({
            id: p.id,
            name: p.title,
            price: Math.round(p.price * 83),
            thumbnail: p.thumbnail,
          }));
          setSearchResults(results);
          setShowResults(true);
        } catch (error) {
          console.error("Search error:", error);
          setSearchResults([]);
          setShowResults(false);
        } finally {
          setIsSearching(false);
        }
      } else {
        setSearchResults([]);
        setShowResults(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleProductClick = (id) => {
    setShowResults(false);
    setSearchQueryLocal("");
    navigate(`/ProductPaga/${id}`);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowResults(false);
      dispatch(setSearchQuery(searchQuery));
      dispatch(searchProducts(searchQuery));
      navigate(`/?search=${encodeURIComponent(searchQuery)}`);
    } else {
      dispatch(setSearchQuery(''));
      dispatch(fetchProducts());
      navigate("/");
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setSearchQueryLocal("");
    setSearchResults([]);
    setShowResults(false);
    dispatch(setSearchQuery(''));
    dispatch(fetchProducts());
  };

  return (
    <>
      <header className="header-container">
        {/* Logo Section */}
        <div className="header-logoBar">
          <Link to="/" className="logo" onClick={handleLogoClick}>
            <img src="./image/amazonlog.png" alt="Amazon" />
            </Link>
          
          {/* Delivery Address */}
          <div className="header-addSelector">
            <LocationOnIcon className="location-icon" />
            <div className="address-text">
              <span>Deliver to</span>
              <p className="bold">India</p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="header-searchBar" ref={searchRef}>
          <form className="headerSearchBar" onSubmit={handleSearchSubmit}>
            <select id="header-category">
              <option value="all">All</option>
              <option value="smartphones">Smartphones</option>
              <option value="laptops">Laptops</option>
              <option value="fragrances">Fragrances</option>
              <option value="skincare">Skincare</option>
              <option value="groceries">Groceries</option>
              <option value="home-decoration">Home Decoration</option>
            </select>
            <input
              className="searchBar"
              type="text"
              placeholder="Search Amazon.in"
              value={searchQuery}
              onChange={(e) => setSearchQueryLocal(e.target.value)}
              onFocus={() => searchQuery.length > 1 && setShowResults(true)}
            />
            <button className="searchButton" type="submit">
              <SearchIcon />
            </button>
          </form>
          
          {/* Search Results Dropdown */}
          {showResults && (
            <div className="search-results-dropdown">
              {isSearching ? (
                <div className="search-loading">Searching...</div>
              ) : searchResults.length > 0 ? (
                searchResults.map((product) => (
                  <div 
                    key={product.id} 
                    className="search-result-item"
                    onClick={() => handleProductClick(product.id)}
                  >
                    <img src={product.thumbnail} alt={product.name} />
                    <div className="search-result-info">
                      <p className="search-result-name">{product.name}</p>
                      <p className="search-result-price">₹{product.price.toLocaleString()}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="search-no-results">No results found</div>
              )}
          </div>
          )}
        </div>
           
        {/* Right Menu */}
        <div className="header-menuBar">
          {/* Language */}
          <div className="menu-items">
              <div className="flag flexBox">  
              <img 
                src="https://flagcdn.com/w40/in.png" 
                alt="IN"
                style={{ width: '20px', borderRadius: '2px' }}
              />
              <span style={{ fontWeight: 700, color: 'white', fontSize: '14px' }}>EN</span>
              <ArrowDropDownIcon style={{ color: '#ccc', marginLeft: '-4px' }} />
              </div>
          </div>

          {/* Account */}
          <div className="menu-items">
            <span>Hello, Sign in</span>
            <p className="bold">
              Account & Lists
              <ArrowDropDownIcon style={{ verticalAlign: 'middle', marginLeft: '-4px' }} />
            </p>
          </div>

          {/* Returns */}
          <div className="menu-items">
            <span>Returns</span>
            <p className="bold">& Orders</p>
          </div>

          {/* Wishlist */}
          <Link to="/wishlist">
            <div className="menu-items wishlist-section">
              <div className="wishlist-icon-wrapper">
                <FavoriteBorderIcon style={{ fontSize: '24px' }} />
                {wishlistCount > 0 && (
                  <span className="wishlist-count">{wishlistCount}</span>
                )}
              </div>
              <span className="wishlist-text">Wishlist</span>
            </div>
          </Link>

          {/* Cart */}
          <Link to="/CartPage">
            <div className="menu-items cart-section">
              <div className="cart-icon-wrapper">
                <ShoppingCartOutlinedIcon style={{ fontSize: '32px' }} />
                {cartCount > 0 && (
                  <span className="cart-count">{cartCount}</span>
                )}
              </div>
              <span className="cart-text">Cart</span>
          </div>
          </Link>
        </div>
      </header>
      <NavBar />
      
      {/* Additional Styles */}
      <style>{`
        .search-results-dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          border: 1px solid #ddd;
          border-top: none;
          border-radius: 0 0 8px 8px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          max-height: 400px;
          overflow-y: auto;
          z-index: 1000;
        }
        
        .header-searchBar {
          position: relative;
        }
        
        .search-result-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 16px;
          cursor: pointer;
          transition: background-color 0.15s ease;
          border-bottom: 1px solid #f0f0f0;
        }
        
        .search-result-item:last-child {
          border-bottom: none;
        }
        
        .search-result-item:hover {
          background-color: #f7f7f7;
        }
        
        .search-result-item img {
          width: 50px;
          height: 50px;
          object-fit: contain;
          background: #f8f8f8;
          border-radius: 4px;
          padding: 4px;
        }
        
        .search-result-info {
          flex: 1;
        }
        
        .search-result-name {
          font-size: 14px;
          color: #0f1111;
          margin: 0;
          line-height: 1.3;
        }
        
        .search-result-price {
          font-size: 14px;
          font-weight: 600;
          color: #b12704;
          margin: 4px 0 0 0;
        }
        
        .search-loading,
        .search-no-results {
          padding: 20px;
          text-align: center;
          color: #565959;
          font-size: 14px;
        }
        
        .wishlist-section {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        
        .wishlist-icon-wrapper {
          position: relative;
        }
        
        .wishlist-count {
          position: absolute;
          top: -6px;
          right: -8px;
          background-color: #cc0c39;
          color: white;
          font-size: 13px;
          font-weight: 700;
          min-width: 20px;
          height: 20px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 5px;
          border: 2px solid #131921;
          box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }
        
        .wishlist-text {
          font-size: 12px;
          font-weight: 600;
        }

        /* Responsive Styles */
        @media (max-width: 1024px) {
          .header-addSelector {
            max-width: 120px;
          }
          
          .header-addSelector span {
            font-size: 11px;
          }
          
          .menu-items span {
            font-size: 12px;
          }
        }

        @media (max-width: 768px) {
          .search-results-dropdown {
            max-height: 300px;
          }
          
          .search-result-item {
            padding: 8px 12px;
            gap: 8px;
          }
          
          .search-result-item img {
            width: 40px;
            height: 40px;
          }
          
          .search-result-name {
            font-size: 13px;
          }
          
          .search-result-price {
            font-size: 13px;
          }
          
          .wishlist-count {
            font-size: 11px;
            min-width: 18px;
            height: 18px;
            top: -4px;
            right: -6px;
          }
        }

        @media (max-width: 480px) {
          .search-results-dropdown {
            max-height: 250px;
            border-radius: 0 0 4px 4px;
          }
          
          .search-result-item {
            padding: 6px 10px;
            gap: 6px;
          }
          
          .search-result-item img {
            width: 35px;
            height: 35px;
          }
          
          .search-result-name {
            font-size: 12px;
          }
          
          .search-result-price {
            font-size: 12px;
          }
          
          .wishlist-count,
          .cart-count {
            font-size: 10px;
            min-width: 16px;
            height: 16px;
            border: 1px solid;
          }
          
          .cart-icon-wrapper svg,
          .wishlist-icon-wrapper svg {
            font-size: 28px !important;
          }
        }
      `}</style>
    </>
  );
};

export default Header;
