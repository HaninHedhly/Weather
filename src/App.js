
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

// Import des composants
import Header from "./components/Header";
import Login from "./components/Login";
import WeatherForm from "./components/WeatherForm";
import Home from "./pages/Home";
import About from "./pages/About";
import Weather from "./pages/Weather";

function App() {
  return (
    <Router>
      {/* Barre de navigation */}
      <Header />

      {/* Routes principales */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/weather" element={<WeatherForm />} />
        <Route path="/forecast" element={<Weather />} />
      </Routes>
    </Router>
  );
}

export default App;



