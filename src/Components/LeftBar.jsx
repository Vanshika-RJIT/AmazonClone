import { useDispatch, useSelector } from "react-redux";
import CloseIcon from "@mui/icons-material/Close";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { LeftMenuBox, LeftMenuBox2 } from "./LeftMenuBox";
import {
  LeftBarItem,
  shopByCategory,
  ProgramsFeatures,
  Trending,
} from "../Details/LeftBarItem";
import { selectSidebarOpen, closeSidebar } from "../store/slices/uiSlice";

const LeftBar = () => {
  const dispatch = useDispatch();
  const isOpen = useSelector(selectSidebarOpen);

  return (
    <>
      <div className={`leftBar-section ${isOpen ? "active" : ""}`}>
        {/* Overlay */}
        <div className="leftBar-overlay" onClick={() => dispatch(closeSidebar())}></div>

        {/* Sidebar */}
        <div className={`leftBar-container ${isOpen ? "active" : ""}`}>
          {/* Header */}
          <div className="leftBar-header">
            <AccountCircleIcon style={{ fontSize: "32px" }} />
            <span>Hello, Sign In</span>
                </div>

          {/* Menu Content */}
          <div className="leftBar-information">
            <LeftMenuBox2 title="Trending" listDetail={Trending} />
            <LeftMenuBox
              title="Digital Content And Devices"
              listDetail={LeftBarItem}
            />
            <LeftMenuBox title="Shop By Category" listDetail={shopByCategory} />
            <LeftMenuBox
              title="Programs & Features"
              listDetail={ProgramsFeatures}
            />
            
            {/* Additional Links */}
            <div className="leftbar-menu-box">
              <p className="title">Help & Settings</p>
              <ul>
                <li>Your Account</li>
                <li>Customer Service</li>
                <li>Sign In</li>
              </ul>
            </div>
            </div>

          {/* Close Button */}
          <button className="leftbar-close-btn" onClick={() => dispatch(closeSidebar())}>
            <CloseIcon />
          </button>
        </div>
      </div>
    </>
  );
};

export default LeftBar;
