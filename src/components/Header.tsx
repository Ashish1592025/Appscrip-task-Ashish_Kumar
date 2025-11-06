import { Search, Heart, ShoppingCart, User } from "lucide-react";
import logo from "@/assets/logo.png";

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        {/* Top Bar */}
        <div className="header-topbar">
          <div className="header-topbar-left">
            <span>24 / 7 SUPPORT (24*7)</span>
            <span>EXPRESS DELIVERY 24/7</span>
            <span>30 DAYS RETURN PERIOD</span>
          </div>
          <div className="header-topbar-right">
            <button>ENG</button>
          </div>
        </div>

        {/* Main Header */}
        <div className="header-main">
          <img src={logo} alt="Logo" className="header-logo" />
          
          <div className="header-logo-text">
            LOGO
          </div>

          <div className="header-actions">
            <button>
              <Search />
            </button>
            <button>
              <Heart />
            </button>
            <button>
              <ShoppingCart />
            </button>
            <button>
              <User />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="header-nav">
          <a href="#">SHOP</a>
          <a href="#">SKILLS</a>
          <a href="#">STORIES</a>
          <a href="#">ABOUT</a>
          <a href="#">CONTACT US</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
