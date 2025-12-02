import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="header-contents">
        <h2 className="header-title">Order Your Favourite Food Here</h2>

        <p className="header-description">
          Choose from a diverse menu featuring a delicious selection of dishes,
          all crafted with fresh ingredients and culinary expertise. Our mission
          is to satisfy your cravings and elevate your dining experience—one
          delicious meal at a time.
        </p>

        <a href="#explore-menu" className="header-button-link">
          <button className="header-button">View Menu</button>
        </a>
      </div>
    </header>
  );
};

export default Header;
