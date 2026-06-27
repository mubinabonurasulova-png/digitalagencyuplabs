import React from "react";
import style from "./Smart.module.css";

function Platform() {
  return (
    <section className="container">
      <img src="./2.svg" alt="" />

      <div className={style.text}>
        <h3>
          <span>ABOUT US</span> <br />
          Platform Dedicated To Promoting
        </h3>
        <p>
          As a rule the organization settles on the inventive and media choices.
          Regularly it supplies supporting statistical.
        </p>
        <button>What we do? </button>
      </div>
    </section>
  );
}

export default Platform;
