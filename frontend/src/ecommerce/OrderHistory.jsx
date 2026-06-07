import React, { useEffect, useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

const OrderHistory = () => {

  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const thStyle = {
    padding: "12px",
    textAlign: "left",
    fontWeight: "600",
    fontSize: "14px",
    color: "#333",
  };

  const tdStyle = {
    padding: "12px",
    borderBottom: "1px solid #eee",
    fontSize: "14px",
  };

  // ORDER DETAILS PAGE
  const handleOrderClick = (order) => {

    navigate(`/orderDetails/${order._id}`);
  };

  // PAYMENT PAGE
  const handlePayment = (order) => {

    navigate(`/payment/${order._id}`);
  };

  const fetchOrders = async () => {

    try {

      const userId = sessionStorage.getItem("id");

      if (!userId) {

        setOrders([]);

        setLoading(false);

        return;
      }

      const res = await axios.get(
        `http://localhost:5000/api/addorder/history/${userId}`
      );

      setOrders(res.data?.orders || []);

    } catch (err) {

      console.error("Error fetching orders:", err);

      setOrders([]);

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    fetchOrders();

  }, []);

  if (loading) {

    return (
      <p style={{ textAlign: "center" }}>
        Loading orders...
      </p>
    );
  }

  return (

    <section className="section-p1">

      <h4
        style={{
          marginBottom: "15px",
          textAlign: "center",
        }}
      >
        Your Order History
      </h4>

      {orders.length === 0 ? (

        <p
          style={{
            textAlign: "center",
            fontSize: "18px",
          }}
        >
          No orders found
        </p>

      ) : (

        <div style={{ overflowX: "auto" }}>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              background: "#fff",
              boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >

            <thead style={{ background: "#f5f5f5" }}>

              <tr>

                <th style={thStyle}>Order ID</th>

                <th style={thStyle}>Status</th>

                <th style={thStyle}>Final Total</th>

                <th style={thStyle}>Items</th>

                <th style={thStyle}>Date</th>

                <th style={thStyle}>Time</th>

                <th style={thStyle}>Payment</th>

              </tr>

            </thead>

            <tbody>

              {orders.map((order) => {

                const totalItems = Array.isArray(order?.items)
                  ? order.items.reduce(
                    (sum, item) => sum + (item.quantity || 0),
                    0
                  )
                  : 0;

                return (

                  <tr
                    key={order?._id}
                  >

                    {/* ORDER ID */}
                    <td style={tdStyle}>

                      <span
                        onClick={() => handleOrderClick(order)}
                        style={{
                          color: "#2563eb",
                          cursor: "pointer",
                          fontWeight: "600",
                          textDecoration: "underline",
                        }}
                      >
                        {order?._id}
                      </span>

                    </td>

                    {/* STATUS */}
                    <td
                      style={{
                        ...tdStyle,
                        fontWeight: "bold",
                        color:
                          order?.status === "approved"
                            ? "green"
                            : order?.status === "rejected"
                              ? "red"
                              : "orange",
                      }}
                    >
                      {order?.status || "pending"}
                    </td>

                    {/* TOTAL */}
                    <td style={tdStyle}>
                      ₹{order?.total || 0}
                    </td>

                    {/* ITEMS */}
                    <td style={tdStyle}>
                      {totalItems}
                    </td>

                    {/* DATE */}
                    <td style={tdStyle}>
                      {order?.createdAt
                        ? new Date(order.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>

                    {/* TIME */}
                    <td style={tdStyle}>
                      {order?.createdAt
                        ? new Date(order.createdAt).toLocaleTimeString()
                        : "N/A"}
                    </td>

                    {/* PAYMENT BUTTON */}
                    <td style={tdStyle}>
                      {order?.paymentStatus === "completed" ? (
                        <span
                          style={{
                            color: "green",
                            fontWeight: "bold",
                          }}
                        >
                          Payment Completed
                        </span>
                      ) : (
                        <button
                          onClick={() => handlePayment(order)}
                          disabled={order?.status !== "approved"}
                          style={{
                            padding: "8px 14px",
                            background:
                              order?.status === "approved"
                                ? "#2563eb"
                                : "#9ca3af",
                            color: "#fff",
                            border: "none",
                            borderRadius: "6px",
                            cursor:
                              order?.status === "approved"
                                ? "pointer"
                                : "not-allowed",
                            fontWeight: "600",
                          }}
                        >
                          Pay Now
                        </button>
                      )}
                    </td>

                  </tr>
                );
              })}

            </tbody>

          </table>

        </div>
      )}

    </section>
  );
};

export default OrderHistory;