import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/milk.css"; 

import milk1 from "../images/milk1.png";
import milk2 from "../images/milk2.png";
import milk3 from "../images/milk3.png";
import milk4 from "../images/milk4.png";
import milk5 from "../images/milk5.png";
import milk6 from "../images/milk6.png";

const milkImages = [milk1, milk2, milk3, milk4, milk5, milk6]

function Milk() {
    const navigate = useNavigate();
    const [imageIndex, setImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setImageIndex((prevIndex) => {
                if (prevIndex < milkImages.length - 1) {
                    return prevIndex + 1;
                } else {
                    clearInterval(interval);
                    return prevIndex;
                }
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);
    

    return (
        <div className="container">
            <h1 className="title">VIRATUEL COFFEE</h1>
            <div>
                <img src={milkImages[imageIndex]} alt="Steamed milk pouring" className="milk-image" />
            </div>
            <button className="button" onClick={() => navigate("/latteart")}>
                REMEMBER THE LATTEART
            </button>
        </div>
    );
}

export default Milk;
