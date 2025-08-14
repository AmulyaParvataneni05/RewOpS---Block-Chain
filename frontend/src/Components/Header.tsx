import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from '../assets/logo.jpg'
import "../styles/style.css";
import { wallet } from "../lib/rewopsApi"; // Adjust path if needed

const Header: React.FC = () => {
  const location = useLocation();
  const [address, setAddress] = useState<string | null>(null);

  useEffect(() => {
    // Check if already connected
    wallet.account().then(acc => {
      if (acc && acc.address) setAddress(acc.address);
    });
  }, []);

  const handleConnect = async () => {
    try {
      await wallet.connect();
      const acc = await wallet.account();
      if (acc && acc.address) setAddress(acc.address);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (e) {
      alert("Failed to connect wallet.");
    }
  };

  return (
    <header className="nav">
      <div className="brand">
        <Link to="/">
          <img src={logo} className="logo" alt="logo" />
        </Link>
        {(location.pathname === "/profile" ||
          location.pathname === "/" ||
          location.pathname === "/contribution") && "Code Contribution Platform"}
      </div>
      {location.pathname === "/" && (
        <div className="search-bar">
          <input
            id="search"
            type="text"
            placeholder="Search by title, URL"
          />
        </div>
      )}
      <nav>
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>
          Feed
        </Link>
        <Link
          to="/profile"
          className={location.pathname === "/profile" ? "active" : ""}
        >
          Profile
        </Link>
        {address ? (
          <span className="wallet-address">
            {address.slice(0, 6)}...{address.slice(-4)}
          </span>
        ) : (
          <button id="connectBtn" className="btn primary" onClick={handleConnect}>
            Connect Wallet
          </button>
        )}
      </nav>
    </header>
  );
};
export default Header;