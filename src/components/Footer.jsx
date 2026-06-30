import React from "react";
import style from "./Footer.module.css";

function Footer() {
  return (
    <footer className="container">
      <div className={style.form}>
        <div className={style.div}>
          <h3>Sign Up to Our Newsletter</h3>
          <h4>Yours could be one of them.</h4>
          <form>
            <img src="./email.svg" alt="" />
            <input type="email" placeholder="Enter your email" />
            <button>Send</button>
          </form>
        </div>
      </div>

      <div className={style.gradient}>
        <h4>
          © 2021 DigitalAnalyst.org. A 50 non-profit organization. EIN: -3410655
        </h4>
        <img src="./face.svg" alt="" />
        <button>Sign Up</button>
      </div>
    </footer>
  );
}

export default Footer;
