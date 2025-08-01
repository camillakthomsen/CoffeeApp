import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/home.css";
import emptyKop from "../images/empty-kop.png";


function Home() {
    const navigate = useNavigate();

    return (
        <div className="container">
            <h1 className="title">VIRATUEL COFFEE</h1>
            <div>
                <img src={emptyKop} alt="Empty kop" className="empty-kop" />
            </div>
            <button className="button" onClick={() => navigate("/espresso")}>
                POUR THE ESPRESSO
            </button>
        </div>
    )
}

export default Home;