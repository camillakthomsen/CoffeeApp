import React from "react";
import { Routes, Route } from "react-router-dom";  // Fjern "Router" fra import
import Home from "./components/home";
import Espresso from "./components/espresso";
import Milk from "./components/milk";
import LatteArt from "./components/latteart";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/espresso" element={<Espresso />} />
      <Route path="/milk" element={<Milk />} />
      <Route path="/latteart" element={<LatteArt />} />
    </Routes>
  );
}

export default App;
