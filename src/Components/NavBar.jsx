import { useDispatch } from "react-redux";
import NavBarItem from "../Details/NavBarItem";
import MenuIcon from "@mui/icons-material/Menu";
import LeftBar from "./LeftBar";
import { openSidebar } from "../store/slices/uiSlice";

const NavBar = () => {
  const dispatch = useDispatch();

  return (
    <>
      <nav id="Navbar-container">
        {/* All Menu Toggle */}
        <div className="leftBarSection" onClick={() => dispatch(openSidebar())}>
          <MenuIcon />
          <span>All</span>
        </div>

        {/* Navigation Links */}
        <div className="Navbar-menu">
            <ul>
            {NavBarItem.map((item) => (
              <li className="Navbar-menu-item" key={item.id}>
                {item.MenuItem}
              </li>
            ))}
            </ul>
        </div>

        {/* Promo Section */}
        <div className="offer-section">
          <div className="promo-banner">
            <span className="promo-text">Holiday Deals</span>
            </div>
        </div>

        <LeftBar />
      </nav>
      
      <style>{`
        .promo-banner {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .promo-text {
          color: white;
          font-weight: 700;
          font-size: 14px;
          background: linear-gradient(90deg, #ff6b6b, #ee5a24);
          padding: 4px 12px;
          border-radius: 4px;
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
      `}</style>
    </>
  );
};

export default NavBar;
