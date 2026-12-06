import React from "react";
import ReactDom from "react-dom/client";
import "./Navbar.css";

function Navbar(){
    return (
        <nav className="Navbar">
            <div classname="logo">
                🍔 Foodie<span>Hub</span>
            </div>
        <ul className="nav-links">
            <li>Home</li>
            <li>Menu</li>
            <li>About</li>
            <li>Contact</li>
        </ul>
        <button className="login-btn">Login</button>
        </nav>
        
    );
}
export default Navbar;