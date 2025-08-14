import React from "react";
import "../styles/style.css";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Aptos Code Contribution Platform. All rights reserved.</p>
    </footer>
  );
};

export default Footer;