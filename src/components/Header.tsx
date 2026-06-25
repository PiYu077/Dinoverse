import React from "react";
import logo from "../assets/logo.png"; // place your PNG in src/assets

const Header: React.FC = () => {
  return (
    <header className="header">
      <img src={logo} alt="Dinoverse Logo" className="logo" />
    </header>
  );
};

export default Header;
