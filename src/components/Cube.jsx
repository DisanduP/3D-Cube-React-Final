import React from "react";
import "../styles/cube.css";

export default function Cube() {
  return (
    <>
      <div className="grid">
        <label htmlFor="front" className="btn">Front</label>
        <label htmlFor="left" className="btn">Left</label>
        <label htmlFor="right" className="btn">Right</label>
        <label htmlFor="top" className="btn">Top</label>
        <label htmlFor="bottom" className="btn">Bottom</label>
        <label htmlFor="back" className="btn">Back</label>
      </div>

      <input type="radio" name="face" id="front" />
      <input type="radio" name="face" id="left" />
      <input type="radio" name="face" id="right" />
      <input type="radio" name="face" id="top" />
      <input type="radio" name="face" id="bottom" />
      <input type="radio" name="face" id="back" />

      <div className="container">
        <div className="cube">
          <div className="face front">Front</div>
          <div className="face back">Back</div>
          <div className="face top">Top</div>
          <div className="face right">Right</div>
          <div className="face left">Left</div>
          <div className="face bottom">Bottom</div>
        </div>
      </div>
    </>
  );
}
