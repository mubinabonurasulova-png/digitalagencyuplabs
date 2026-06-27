import React from "react";
import style from "./Smart.module.css";

function Smart() {
  return (
    <section className="container">
      <div className={style.text}>
        <h3>
          <span>SMART BUSSINES</span> <br />
          Connecting people is our <span>business</span>
        </h3>
        <p>
          As a rule the organization settles on the inventive and media choices.
          Regularly it supplies supporting statistical.
        </p>
        <div className={style.btn}>
          <button>Get Started</button>
          <a href="#">
            <img src="./vd.svg" alt="" />
          </a>
        </div>
      </div>

      <img src="./1.svg" alt="" />
    </section>
  );
}

export default Smart;
