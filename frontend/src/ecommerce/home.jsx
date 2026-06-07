import React from 'react';
import { Link } from 'react-router-dom';
import '../style.css';

import '@fortawesome/fontawesome-free/css/all.min.css'



const home = () => {
    const products = [
        { img: 'f1.png', text: 'Free Shipping' },
        { img: 'f2.png', text: 'Online order' },
        { img: 'f3.png', text: 'Save money' },
        { img: 'f4.png', text: 'Promotions' },
        { img: 'f5.png', text: 'Happy sell' },
        { img: 'f6.png', text: '24/7 support' }
    ];
    const products1 = [
        { img: 'f1.jpg', brand: 'Nike', name: 'Cartoon Astranaut T-shirts', price: '$78' },
        { img: 'f2.jpg', brand: 'Puma', name: 'Cartoon Pro-Astranaut T-shirts', price: '$82' },
        { img: 'f3.jpg', brand: 'Reebok', name: 'Cartoon New-Astranaut shirts', price: '$83' },
        { img: 'f4.jpg', brand: 'Under Armour', name: 'Cartoon Armour T-shirts', price: '$91' },
        { img: 'f5.jpg', brand: 'Adidas Originals', name: 'Cartoon Originals T-shirts', price: '$86' },
        { img: 'f6.jpg', brand: "Levi's", name: "Levi's Denim T-shirts", price: '$89' },
        { img: 'f7.jpg', brand: 'H&M', name: 'Cartoon H&M Jeans', price: '$102' },
        { img: 'f8.jpg', brand: 'Zara', name: 'Zara Renault Kurti', price: '$68' }
    ];
    const products2 = [
        { img: "n1.jpg", brand: "Nike", name: "Light Blue Shirt", price: 88 },
        { img: "n2.jpg", brand: "Puma", name: "Astranaut T-shirt", price: 81 },
        { img: "n3.jpg", brand: "Reebok", name: "New-White shirt", price: 89 },
        { img: "n4.jpg", brand: "Under Armour", name: "Armour shirts", price: 59 },
        { img: "n5.jpg", brand: "Adidas Originals", name: "Originals Denim shirts", price: 84 },
        { img: "n6.jpg", brand: "Levi's", name: "Levi's half pants", price: 89 },
        { img: "n7.jpg", brand: "H&M", name: "Khaki H&M Shirt", price: 102 },
        { img: "n8.jpg", brand: "Zara", name: "Zara Renault Trendy shirt", price: 42 }
    ];
    return (
        <div>
            <title>Our app</title>
            
            <section id="hero">
                <h4>Trade-in-offer</h4>
                <h2>Super value deals</h2>
                <h1>On all products</h1>
                <p>Save more with coupon and up to 70% off</p>
                <button>Shop now</button>
            </section>
            <section id="feature" className="section-p1">
                {products.map((item, index) => (
                    <div className="fe-box" key={index}>
                        <img src={`/img/features/${item.img}`} alt="" />
                        <h6>{item.text}</h6>
                    </div>
                ))}
            </section>
            <section id="product-1" className="section-p1">
                <h2>Featured Product</h2>
                <p>Summer Collection New Modern Design</p>
                <div className="pro-container">

                    {products1.map((item, index) => (
                        <div className="pro" key={index}>
                            <img src={`/img/products/${item.img}`} alt="" />

                            <div className="des">
                                <span>{item.brand}</span>
                                <h5>{item.name}</h5>

                                <div className="star">
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                </div>

                                <h4>{item.price}</h4>
                            </div>

                            <button className="cart">
                                <i className="fa-solid fa-cart-shopping"></i>
                            </button>
                        </div>
                    ))}


                </div>


            </section>
            <section id="banner" className="section-m1">
                <h4>Repair services</h4>
                <h2>Up to<span>70% Off</span>-All t-shirts and accessories</h2>
                <button className="normal">Explore more..</button>
            </section>
            <section id="product-1" className="section-p1">
                <h2>New Arrivals</h2>
                <p>Summer Collection New Modern Design</p>
                <div className="pro-container">
                    {products2.map((item, index) => (
                        <div className="pro" key={index}>
                            <img src={`img/products/${item.img}`} alt="" />

                            <div className="des">
                                <span>{item.brand}</span>
                                <h5>{item.name}</h5>

                                <div className="star">
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                </div>

                                <h4>${item.price}</h4>
                            </div>

                            <a href="#">
                                <i className="fa-solid fa-cart-shopping cart"></i>
                            </a>
                        </div>
                    ))}
                </div>


            </section>
            <section id="sm-banner" className="section-p1">
                <div className="banner-box">
                    <h4>crazy deals</h4>
                    <h2>buy 1 get 1 free</h2>
                    <span>The best classNameic dress is on sale at cara</span>
                    <button className="white">Learn more</button>

                </div>
                <div className="banner-box banner-box2">
                    <h4>spring/summer</h4>
                    <h2>upcoming season</h2>
                    <span>The best classNameic dress is on sale at cara</span>
                    <button className="white">Learn more</button>

                </div>


            </section>
            <section id="banner3" className="section-p1">
                <div className="banner-box ">

                    <h2>Sessional Sale</h2>
                    <h3>Winter Collection -50% OFF</h3>
                </div>
                <div className="banner-box banner-box2">

                    <h2>New Footwear Collection</h2>
                    <h3>Spring/Summer 2022</h3>
                </div>
                <div className="banner-box banner-box3">

                    <h2>T-shirts</h2>
                    <h3>New Trendy Prints</h3>
                </div>


            </section>
            

        </div>







    )
}

export default home;