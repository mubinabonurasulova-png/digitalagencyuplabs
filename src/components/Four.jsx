import React from "react";
import style from "./Three.module.css";

function Four() {
  return (
    <section className="container">
      <div className={style.four}>
        <h3>What Our Customers are Saying.</h3>
        <div>
          <img src="./11.svg" alt="" />
          <img src="./22.svg" alt="" />
        </div>
      </div>
    </section>
  );
}

export default Four;
