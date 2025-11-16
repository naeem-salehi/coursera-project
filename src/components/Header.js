import React from "react";
import logo from "../logo.svg"; // adjust the path if your image is elsewhere

function Header() {
  return (
    <header>
      <img
        src={logo}
        alt="Little Lemon Logo"
        style={{ width: "150px", height: "auto" }}
      />
    </header>
  );
}

export default Header;
