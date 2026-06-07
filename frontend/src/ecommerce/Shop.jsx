
import React from 'react'
import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";



const Shop = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/api/product/products")
            .then(res => res.json())
            .then(data => setProducts(data));
    }, []);
    return (
        <>

            <section id="page-header">
                <h2>#stayhome</h2>
                <p>Save more with coupon and up to 70% off</p>
            </section>
            <section id="product-1" className="section-p1">
                <div className="pro-container">
                        
                        {products.map((p) => (
                        <Link to={`/product/${p._id}`} style={{ textDecoration: "none" }} className="pro" key={p._id}>

                            <img src={p.product_image} alt={p.product_name} style={{ height: "180px" }} />

                            <div className="des">
                                <span >{p.brand}</span>
                                <h5>{p.product_name}</h5>

                                <div className="star">
                                    {[...Array(p.star)].map((_, i) => (
                                        <i className="fas fa-star" key={i}></i>
                                    ))}
                                </div>

                                <h4>₹{p.price}</h4>
                            </div>
                            

                            <FaShoppingCart style={{ height: "20px" }} />
                            

                        </Link>
                    ))}
                    
                    

                </div>
            </section>
            <section id="pagination" className="section-p1">
                <a href="#">1</a>
                <a href="#">2</a>
                <a href="#"><i className="fa-solid fa-arrow-right" /></a>
            </section>
           

        </>

    )
}
export default Shop




