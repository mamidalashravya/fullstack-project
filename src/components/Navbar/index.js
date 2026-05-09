import {Link} from "react-router-dom";
import React, {useState} from "react";
import "./index.css";
import logoIcon from "../../images/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo-section">
          <img src={logoIcon} className="logo-icon" alt="logo" />
          <h1 className="logo-name">Tasty Kitchens</h1>
        </div>

        <div className="menu-icon" onClick={toggleMenu}>
          ☰
        </div>

        <ul className={isOpen ? "nav-links active" : "nav-links"}>
          <li>
            <Link className="home-link" to="/">Home</Link>
          </li>
          <li>
            <Link className="cart-link" to="/cart">Cart</Link>
          </li>
          <li>
            <Link className="logout-btn" to="/logout">Logout</Link>
          </li>
        
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;