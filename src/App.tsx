import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Toast from "./Components/Toast";
import Home from "./pages/Home";
import Submit from "./pages/Submit";
import Profile from "./pages/Profile";
import Contribution from "./pages/Contribution";

const App: React.FC = () => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/submit" element={<Submit />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/contribution" element={<Contribution />} />
      </Routes>
      <Toast />
    </Router>
  );
};

export default App;