import React from "react";
import Link from "next/link";
//import "@app/components/Navbar/Navbar.css";

const Navbar: React.FC = () => {
  return (
    <nav className="navbar" role="navigation">
      <div className="navbar-left">
        <p className="testLeft"></p>
      </div>

      <div className="navbar-center">
        <ul className="navbar-links">
          <li>
            <Link href="/">Home</Link>
          </li>
        </ul>
      </div>

      <div className="navbar-right"></div>
    </nav>
  );
};

export default Navbar;
