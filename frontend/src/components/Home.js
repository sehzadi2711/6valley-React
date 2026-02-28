import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom";

const Home = () => {
    const [products, setProducts] = useState([]);
    const [pageDetails, setPageDetails] = useState([]);
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        document.title = "Home - 6Valley";
        getProducts();
        getPage();
    },[]);

    const getProducts = async () => {
        let result = await fetch('http://localhost:5000/products');
        result = await result.json();
        setProducts(result);
    }
    const getPage = async () => {
        let result = await fetch("http://localhost:5000/pages/home");
        result = await result.json();
        setPageDetails(result);
    }
    const openPopup = (item) => {
        setSelectedProduct(item);
        setIsPopupOpen(true);
    }
    const closePopup = () => {
        setSelectedProduct(null);
        setIsPopupOpen(false);
    };
    return (
        <div>
            
            {/* Banner Section */}
            <section className="banner">
                <div className="banner-content">
                    <div className="banner-text">
                        <h1>{pageDetails.title}</h1>
                        <p>{pageDetails.desc}</p>
                        <Link to="#" className="btn">Shop Now</Link>
                    </div>
                    <div className="banner-image">
                        <img src={`/images/${pageDetails.image}`} alt="Shopping Banner" />
                    </div>
                </div>
            </section>

            {/* Project Listing Section  */}
            <section className="section">
                <div className="section-title">
                    <h2>Our Projects</h2>
                </div>
                <div className="projects">
                    { products.length > 0 ? products.map((item, index) =>
                        <div className="project-card" onClick={() => openPopup(item)} key={index}>
                            <div className="project-image">
                                <img src={`images/${item.product_img}`} alt="Project 1" />
                            </div>
                            <div className="project-info">
                                <h3>{item.product_title}</h3>
                                <p>{item.product_info}</p>
                            </div>
                        </div>
                        ):(
                            <div>Product Not Found</div>
                        )
                    }
                </div>
            </section>
            
            {/* Product popup   */}
            {isPopupOpen && selectedProduct && (
                <div className={`popup ${isPopupOpen ? "active" : ""}`} id="popup">
                    <div className="popup-content">
                        <div className="popup-header">
                            <h3 id="popup-title">Project Details</h3>
                            <span className="close-popup" onClick={closePopup}>&times;</span>
                        </div>
                        <div className="popup-body">
                            <div className="popup-image">
                                <img id="popup-image" src={`images/${selectedProduct.product_img}`} alt="Project" />
                            </div>
                            <div className="popup-details">
                                <h4 id="popup-subtitle">{selectedProduct.product_subtitle}</h4>
                                <p id="popup-description">{selectedProduct.product_desc}</p>
                                <div id="popup-price">{selectedProduct.product_price}</div>
                                <Link to="#" className="btn">View Project</Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            
        </div>
    )
}
export default Home; 