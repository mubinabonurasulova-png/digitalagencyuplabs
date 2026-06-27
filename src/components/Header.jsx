import React from "react";
import style from "./Header.module.css";

function Header() {
  return (
    <header className="container">
      <nav>
        <img src="./logo.svg" alt="" />
        <div className={style.links}>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Reviews</a>
        </div>
        <button>Get Started</button>
      </nav>
    </header>
  );
}

export default Header;
