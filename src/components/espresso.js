import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/espresso.css";
import kop1 from "../images/Kop1.png";
import kop2 from "../images/Kop2.png";
import kop3 from "../images/Kop3.png";
import kop4 from "../images/Kop4.png";
import kop5 from "../images/Kop5.png";
import kop6 from "../images/Kop6.png";

const images = [kop1, kop2, kop3, kop4, kop5, kop6];

function Espresso() {
    const navigate = useNavigate();
    const [imageIndex, setImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setImageIndex((prevIndex) => {
                if (prevIndex < images.length - 1) {
                    return prevIndex + 1;
                } else {
                    clearInterval(interval);
                    return prevIndex;
                }
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const currentImage = images[imageIndex];

    return (
        <div className="containeresp">
            <h1 className="titleesp">VIRATUEL COFFEE</h1>
            <div className="coffee-cupesp">
                <img src={currentImage} alt="Espresso pouring" className="espresso-image" />
            </div>
            <button className="buttonesp" onClick={() => navigate("/milk")}>
                ADD THE STEAMED MILK
            </button>
        </div>
    );
}

export default Espresso;