import React from "react";
import { Link } from "react-router-dom";
import "../styles/Header.css";

function Header() {
  return (
    <header className="navbar">
      <h2 className="logo">🌦️ Weather App</h2>
      <nav>
        <ul>
          <li><Link to="/">Accueil</Link></li>
          <li><Link to="/weather">Météo</Link></li>
          <li><Link to="/about">À propos</Link></li>
          <li><Link to="/login">Se connecter</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
