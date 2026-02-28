import React from "react"
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer>
            <div className="footer-container">
                <div className="footer-about">
                    <div className="footer-logo">6Valley<span>Shop</span></div>
                    <p>Your one-stop destination for premium projects from trusted vendors. We offer a wide range of digital
                        solutions and creative services.</p>
                    <div className="footer-social">
                        <Link to="#" className="social-icon"><i className="fab fa-facebook-f"></i></Link>
                        <Link to="#" className="social-icon"><i className="fab fa-twitter"></i></Link>
                        <Link to="#" className="social-icon"><i className="fab fa-instagram"></i></Link>
                        <Link to="#" className="social-icon"><i className="fab fa-linkedin-in"></i></Link>
                    </div>
                </div>

                <div className="footer-links">
                    <h3><i className="fas fa-link"></i> Quick Links</h3>
                    <ul>
                        <li><Link to="{{ url('/') }}">Home</Link></li>
                        <li><Link to="{{ url('/about-us') }}">About Us</Link></li>
                        <li><Link to="{{ url('/contact') }}">Contact</Link></li>
                        <li><Link to="#">Projects</Link></li>
                        <li><Link to="#">Vendors</Link></li>
                    </ul>
                </div>

                <div className="footer-links">
                    <h3><i className="fas fa-laptop-code"></i> Projects</h3>
                    <ul>
                        <li><Link to="#">Web Development</Link></li>
                        <li><Link to="#">Mobile Apps</Link></li>
                        <li><Link to="#">Design Services</Link></li>
                        <li><Link to="#">Digital Marketing</Link></li>
                        <li><Link to="#">Consulting</Link></li>
                    </ul>
                </div>

                <div className="footer-links">
                    <h3><i className="fas fa-map-marker-alt"></i> Contact Us</h3>
                    <ul>
                        <li><i className="fas fa-map-marker-alt"></i> 123 E-commerce St, City</li>
                        <li><i className="fas fa-phone"></i> +1 234 567 890</li>
                        <li><i className="fas fa-envelope"></i> info@6valleyshop.com</li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                {/* <p>© {{ date('Y')}} 6Valley Shop. All Rights Reserved. | Designed with <i className="fas fa-heart"
                        style="color: var(--primary-light);"></i> by our team</p> */}
            </div>
        </footer>
    )
}
export default Footer