import React from "react";
import "../styles/latteart.css";
import latteArt from "../images/latteart.png";

function LatteArt() {
    return (
        <div className="container">
            <h1 className="title">VIRATUEL COFFEE</h1>
            <div>
            <img src={latteArt} alt="Latte art" className="latteart-image" />
            </div>
            <h2 className="enjoy-text">ENJOY</h2>
        </div>
    );
}

export default LatteArt;
