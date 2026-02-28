import React from "react"
import { Link } from "react-router-dom";

const Header = () => {
    return (
        <header>
            <div className="header-container">
                <div className="logo">6Valley<span>Shop</span></div>
                <nav>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about-us">About Us</Link></li>
                        <li><Link to="/contact-us">Contact</Link></li>
                        <li><Link to="http://192.168.1.9/6valley/" target="_blank">Products</Link></li>
                    </ul>
                </nav>
            </div>
        </header>
    )
}
export default Header