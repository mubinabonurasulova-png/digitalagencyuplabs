import React from "react";
import style from "./Three.module.css";

function Three() {
  return (
    <section className="container">
      <div className={style.three}>
        <h3>How We Work</h3>
        <div className={style.boxs}>
          <div className={style.box}>
            <img src="./1st.svg" alt="" />
            <h4>Start Design </h4>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra
              suscipit adipiscing elit.
            </p>
          </div>
          <div className={style.box}>
            <img src="./2st.svg" alt="" />
            <h4>Go to Code </h4>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra
              suscipit adipiscing elit.
            </p>
          </div>
          <div className={style.box}>
            <img src="./3st.svg" alt="" />
            <h4>Final Deliverd</h4>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra
              suscipit adipiscing elit.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Three;
