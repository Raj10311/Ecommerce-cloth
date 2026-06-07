import React, { useState, useEffect } from "react";
import axios from "axios";

const Cart = () => {
  const [orderItems, setOrderItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [orderStatus, setOrderStatus] = useState("");

  const fetchCart = async () => {
    try {
      const userId = sessionStorage.getItem("id");
      

      if (!userId) return;

      const response = await axios.get(
        `http://localhost:5000/api/order-item/user/${userId}`
      );

      setOrderItems(response.data);
      setLoading(false);
    } catch (err) {
      setError("Error fetching cart");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();

    
    const handleCartUpdate = () => {
      fetchCart();
    };

    window.addEventListener("cartUpdated", handleCartUpdate);

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdate);
    };
  }, []);
  const total = orderItems.reduce((sum, item) => {
    return sum + item.subtotal;
  }, 0);


  const handleCheckout = async () => {
    try {
      const userId = sessionStorage.getItem("id");

      if (!userId) {
        alert("Please login first");
        return;
      }

      const response = await axios.post(
        "http://localhost:5000/api/addorder/checkout",
        { userId }
      );

      alert(response.data.message || "Order placed successfully");

      // refresh cart after checkout
      fetchCart();

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Checkout failed");
    }
  };

  return (
    <>
      <section id="page-header" className="about-header">
        <h2>#Cart</h2>
        <p>Your shopping cart</p>
      </section>

      <section id="cart" className="section-p1">

        {loading && <p>Loading cart...</p>}
        {error && <p>{error}</p>}

        <table width="100%">
          <thead>
            <tr>
              <td>Image</td>
              <td>Product</td>
              <td style={{ paddingLeft: "95px" }}>Price</td>
              <td style={{ paddingLeft: "35px" }}>Quantity</td>
              <td>Subtotal</td>
            </tr>
          </thead>

          <tbody>
            {orderItems.length === 0 ? (
              <td
                colSpan="5"
                style={{
                  textAlign: "center",
                  fontSize: "50px",
                  padding: "30px",
                  fontWeight: "bold",
                  color: "#9bcffa"

                }}
              >
                Cart is empty
              </td>
            ) : (
              orderItems.map((item) => (
                <tr key={item._id}>
                  <td>
                    <img
                      src={item.product?.product_image}
                      alt="product"
                      width="50"
                    />
                  </td>

                  <td>
                    {item.product?.product_name}
                  </td>

                  <td style={{ paddingLeft: "105px" }}>
                    ${item.product?.price}


                  </td>

                  <td style={{ paddingLeft: "61px" }}>{item.quantity}</td>

                  <td>${item.subtotal}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>




      <section id="cart-add" class="section-p1">
        <div id="coupon">
          <h3>Apply Coupon</h3>
          <div>
            <input type="text" placeholder="Enter your coupon" />
            <button class="normal">Apply</button>
          </div>
        </div>
        <div id="Subtotal">
          <h3>Card totals</h3>
          <table>
            <tr>
              <td>Card subtotal</td>
              <td>${total}</td>
            </tr>
            <tr>
              <td>Shipping</td>
              <td> Free</td>
            </tr>
            <tr>
              <td><strong>Total</strong></td>
              <td><strong>${total}</strong></td>
            </tr>
          </table>
          <button className="normal" onClick={handleCheckout}>
            Proceed to checkout
          </button>
          {orderStatus && (
            <p style={{ marginTop: "10px", fontWeight: "500" }}>
              {orderStatus === "pending" && "⏳ Your order is pending"}
              {orderStatus === "approved" && "✅ Your product is dispatched"}
              {orderStatus === "rejected" && "❌ Your order was rejected"}
            </p>
          )}
        </div>
      </section>
    </>
  )
}

export default Cart









