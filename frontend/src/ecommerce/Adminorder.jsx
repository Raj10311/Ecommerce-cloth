import React, { useEffect, useState } from "react";
import axios from "axios";

const Adminorder = () => {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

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

    const adminId = sessionStorage.getItem("id");
    


    
    const fetchOrders = async () => {

        try {

            if (!adminId) {
                setOrders([]);
                setLoading(false);
                return;
            }

            const res = await axios.get(
                `http://localhost:5000/api/addorder/allorders/${adminId}`
            );

            setOrders(res.data?.orders || []);

        } catch (err) {
            console.log(err);
            setOrders([]);
        } finally {
            setLoading(false);
        }
    };

    
    const updateStatus = async (orderId, status) => {

        try {

            await axios.put(
                `http://localhost:5000/api/addorder/updateorder/${orderId}`,
                {
                    userId: adminId,
                    status: status
                }
            );

            // update UI instantly
            setOrders((prev) =>
                prev.map((o) =>
                    o._id === orderId ? { ...o, status } : o
                )
            );

        } catch (err) {
            console.log(err);
            alert("Failed to update order");
        }
    };

    
    const deleteOrder = async (orderId) => {

        try {

            await axios.delete(
                `http://localhost:5000/api/addorder/deleteorder/${orderId}`,
                {
                    data: { userId: adminId }
                }
            );

            setOrders((prev) =>
                prev.filter((o) => o._id !== orderId)
            );

        } catch (err) {
            console.log(err);
            alert("Failed to delete order");
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    if (loading) {
        return <p style={{ textAlign: "center" }}>Loading orders...</p>;
    }

    return (
        <section className="section-p1">

            <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
                Admin Order list
            </h2>

            {orders.length === 0 ? (
                <p style={{ textAlign: "center" }}>No orders found</p>
            ) : (

                <div style={{ overflowX: "auto" }}>

                    <table style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        background: "#fff",
                        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
                        borderRadius: "10px",
                        overflow: "hidden",
                    }}>

                        <thead style={{ background: "#f5f5f5" }}>
                            <tr>
                                <th style={thStyle}>Order ID</th>
                                <th style={thStyle}>User</th>
                                <th style={thStyle}> Order Status</th>
                                <th style={thStyle}>Total</th>
                                <th style={thStyle}>Date</th>
                                <th style={thStyle}>Approve</th>
                                <th style={thStyle}>Reject</th>
                                <th style={thStyle}>Delete</th>
                            </tr>
                        </thead>

                        <tbody>

                            {orders.map((order) => (

                                <tr key={order?._id}>

                                    <td style={tdStyle}>{order._id}</td>

                                    <td style={tdStyle}>
                                        {order?.user?.name} <br />
                                        <small>{order?.user?.email}</small>
                                    </td>

                                    <td style={{
                                        ...tdStyle,
                                        fontWeight: "bold",
                                        color:
                                            order.status === "approved"
                                                ? "green"
                                                : order.status === "rejected"
                                                    ? "red"
                                                    : "orange",
                                    }}>
                                        {order.status}
                                    </td>

                                    <td style={tdStyle}>${order.total}</td>

                                    <td style={tdStyle}>
                                        {new Date(order.createdAt).toLocaleDateString()}
                                    </td>

                                    {/* APPROVE */}
                                    <td style={tdStyle}>
                                        <button
                                            onClick={() => updateStatus(order._id, "approved")}
                                            style={{
                                                padding: "6px 10px",
                                                background: "green",
                                                color: "#fff",
                                                border: "none",
                                                borderRadius: "5px",
                                                cursor: "pointer"
                                            }}
                                        >
                                            Approve
                                        </button>
                                    </td>

                                   
                                    <td style={tdStyle}>
                                        <button
                                            onClick={() => updateStatus(order._id, "rejected")}
                                            style={{
                                                padding: "6px 10px",
                                                background: "red",
                                                color: "#fff",
                                                border: "none",
                                                borderRadius: "5px",
                                                cursor: "pointer"
                                            }}
                                        >
                                            Reject
                                        </button>
                                    </td>

                                    
                                    <td style={tdStyle}>
                                        <button
                                            onClick={() => deleteOrder(order._id)}
                                            style={{
                                                padding: "6px 10px",
                                                background: "#111",
                                                color: "#fff",
                                                border: "none",
                                                borderRadius: "5px",
                                                cursor: "pointer"
                                            }}
                                        >
                                            Delete
                                        </button>
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </section>
    );
};

export default Adminorder;