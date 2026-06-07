import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const Sproduct = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [productDetails, setProductDetails] = useState(null);
    const [product, setProduct] = useState(null);
    const [mainImg, setMainImg] = useState("");
    const [qty, setQty] = useState(1);
    const [size, setSize] = useState(""); // Added size state
    const [message, setMessage] = useState(""); // For displaying success or error messages

    // Fetch product details and images based on the product id
    useEffect(() => {
        const fetchData = async () => {
            try {
                const detailRes = await axios.get(
                    `http://localhost:5000/api/product/product/${id}`
                );

                const productData = detailRes.data.product;
                const detailsData = detailRes.data.details;

                setProduct(productData);
                setProductDetails(detailsData);

                if (productData?.product_image) {
                    setMainImg(productData.product_image);
                }
            } catch (error) {
                console.log(error.message);
            }
        };

        fetchData();
    }, [id]);

    // Handle Add to Cart
   const addToCart = async () => {


  if (!size) {
    setMessage("Please select a size.");
    return;
  }

  try {
    const userId = sessionStorage.getItem("id");

    if (!userId) {
      alert("Please login first");
      return;
    }

    const res = await axios.post(
      "http://localhost:5000/api/order-item/add-order-item",
      {
        user: userId,
        product: product._id,
        quantity: qty,
        size: size,
      }
    );

    setMessage(res.data.message);

    
    window.dispatchEvent(new Event("cartUpdated"));

    setTimeout(() => {
      navigate("/cart");
      setMessage("");
    }, 2000);

  } catch (error) {
    console.log(error);
    setMessage("Error adding to cart");
  }
};

    // Handle image change on clicking thumbnails
    const handleImageChange = (image) => {
        setMainImg(image);
    };

    return (
        <>
            <section id="prodetails" className="section-p1">
                <div className="single-pro-image">
                    {/* Main image */}
                    <img src={mainImg} width="100%" id="MainImg" alt={product?.product_name} />

                    {/* Small images */}
                    <div className="small-img-group">
                        {productDetails?.images?.map((img, index) => (
                            <div className="small-img-col" key={index}>
                                <img
                                    src={img}
                                    width="100%"
                                    className="small-img"
                                    alt={`Thumbnail ${index + 1}`}
                                    onClick={() => handleImageChange(img)}
                                    style={{ cursor: "pointer" }}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="single-pro-details">
                    <h5>Home / {product?.category}</h5>
                    <h4>{product?.category} Fashion T-shirts</h4>
                    <h2>₹{product?.price}</h2>

                    {/* Size selector */}
                    <select value={size} onChange={(e) => setSize(e.target.value)}>
                        <option>Select size</option>
                        {productDetails?.size?.map((s, index) => (
                            <option key={index} value={s}>
                                {s}
                            </option>
                        ))}
                    </select>

                    {/* Quantity input */}
                    <input
                        type="number"
                        value={qty}
                        onChange={(e) => setQty(Math.max(1, e.target.value))} // Prevent setting quantity to less than 1
                        min="1"
                        style={{ width: "50px" }}
                    />

                    {/* Add to Cart button */}
                    <button className="normal" onClick={addToCart}>
                        Add to Cart
                    </button>

                    {/* Display success or error message */}
                    {message && <p style={{ color: "blue" }}>{message}</p>}

                    <h4>Product Details</h4>
                    <span>{productDetails?.description}</span>
                </div>
            </section>

            <section id="product-1" class="section-p1">
                <h2>Featured Products</h2>
                <p>Summer Collection New Modern Design</p>
                <div className="pro-container">
                    <div class="pro">
                        <img src="/img/products/n2.jpg" alt="" />
                        <div class="des">
                            <span>Puma</span>
                            <h5>Astranaut T-shirt</h5>
                            <div class="star">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                            <h4>₹81</h4>
                        </div>
                        <a href="#"><i class="fa-solid fa-cart-shopping cart"></i></a>
                    </div>



                    <div class="pro">
                        <img src="/img/products/n2.jpg" alt="" />
                        <div class="des">
                            <span>Puma</span>
                            <h5>Astranaut T-shirt</h5>
                            <div class="star">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                            <h4>₹81</h4>
                        </div>
                        <a href="#"><i class="fa-solid fa-cart-shopping cart"></i></a>
                    </div>

                    <div class="pro">
                        <img src="/img/products/n3.jpg" alt="" />
                        <div class="des">
                            <span>Reebok</span>
                            <h5> New-White shirt</h5>
                            <div class="star">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                            <h4>₹89</h4>
                        </div>
                        <a href="#"><i class="fa-solid fa-cart-shopping cart"></i></a>
                    </div>

                    <div class="pro">
                        <img src="/img/products/n4.jpg" alt="" />
                        <div class="des">
                            <span>Under Armour</span>
                            <h5> Armour shirts</h5>
                            <div class="star">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                            <h4>₹59</h4>
                        </div>
                        <a href="#"><i class="fa-solid fa-cart-shopping cart"></i></a>
                    </div>





                </div>


            </section >


        </>
    );
};

export default Sproduct



