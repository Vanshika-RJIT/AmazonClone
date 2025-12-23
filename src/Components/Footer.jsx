import "./Footer.css";
import {
  GettoKnowUs,
  ConnectwithUs,
  MakeMoneywithUs,
  LetUsHelpYou,
} from "../Details/FooterDetail";
import { Link } from "react-router-dom";
import LanguageIcon from "@mui/icons-material/Language";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      {/* Back to Top */}
      <div className="back-to-top" onClick={scrollToTop}>
        Back to top
      </div>

      {/* Main Footer Links */}
      <div className="footer-main">
        <div className="footer-container">
          <div className="footer-columns">
            <FooterColumn heading="Get to Know Us" items={GettoKnowUs} />
            <FooterColumn heading="Connect with Us" items={ConnectwithUs} />
            <FooterColumn heading="Make Money with Us" items={MakeMoneywithUs} />
            <FooterColumn heading="Let Us Help You" items={LetUsHelpYou} />
          </div>
        </div>
      </div>

      {/* Separator */}
      <div className="footer-separator"></div>

      {/* Logo and Settings */}
      <div className="footer-middle">
        <div className="footer-container">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img src="./image/amazonlog.png" alt="Amazon" />
            </Link>

            <div className="footer-settings">
              <button className="settings-btn">
                <LanguageIcon />
                <span>English</span>
                <KeyboardArrowDownIcon />
              </button>

              <button className="settings-btn flag-btn">
                <img
                  src="https://flagcdn.com/w40/in.png"
                  alt="India"
                />
                <span>India</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Country Links */}
      <div className="footer-countries">
        <div className="footer-container">
          <div className="country-list">
            {[
              "Australia",
              "Brazil",
              "Canada",
              "China",
              "France",
              "Germany",
              "Italy",
              "Japan",
              "Mexico",
              "Netherlands",
              "Poland",
              "Singapore",
              "Spain",
              "Turkey",
              "UAE",
              "UK",
              "USA",
            ].map((country) => (
              <span key={country} className="country-link">
                {country}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Links */}
      <div className="footer-bottom">
        <div className="footer-container">
          <div className="bottom-links">
            <div className="links-row">
              <span>AbeBooks - Books, art & collectibles</span>
              <span>Amazon Web Services - Scalable Cloud Computing</span>
              <span>Audible - Download Audio Books</span>
            </div>
            <div className="links-row">
              <span>IMDb - Movies, TV & Celebrities</span>
              <span>Shopbop - Designer Fashion Brands</span>
              <span>Amazon Business - Everything For Your Business</span>
            </div>
            <div className="links-row">
              <span>Prime Now - 2-Hour Delivery on Everyday Items</span>
              <span>Amazon Prime Music - Stream millions of songs</span>
            </div>
          </div>
          <div className="copyright">
            <div className="legal-links">
              <span>Conditions of Use & Sale</span>
              <span>Privacy Notice</span>
              <span>Interest-Based Ads</span>
            </div>
            <p>© 1996-2024, Amazon.com, Inc. or its affiliates</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FooterColumn = ({ heading, items }) => {
  return (
    <div className="footer-column">
      <h4>{heading}</h4>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.item1}</li>
        ))}
      </ul>
    </div>
  );
};

export default Footer;
