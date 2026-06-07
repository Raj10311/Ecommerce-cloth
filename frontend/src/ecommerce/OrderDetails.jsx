import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const OrderDetails = () => {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrder = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/order-item/order-details/${id}`
      );
      setOrder(res.data);
    } catch (err) {
      console.log(err);
      setError("Failed to load order");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const downloadInvoice = () => {
  const doc = new jsPDF();

  // Shop Header
  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.text("PATEL SHOP", 14, 20);

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("Thank you for shopping with us", 14, 28);

  doc.line(14, 33, 195, 33);

  // Order Details
  doc.setFontSize(11);
  doc.text(`Order ID: ${order._id}`, 14, 45);
  doc.text(
    `Date: ${new Date().toLocaleDateString()}`,
    14,
    53
  );
  doc.text(
    `Status: ${order.status}`,
    14,
    61
  );

  // Product Table
  const tableData = order.items.map((item) => [
    item.product?.product_name,
    item.product?.brand,
    item.quantity,
    `Rs. ${item.product?.price}`,
    `Rs. ${item.subtotal}`,
  ]);

  autoTable(doc, {
    startY: 70,
    head: [["Product", "Brand", "Qty", "Price", "Subtotal"]],
    body: tableData,
    theme: "striped",
    headStyles: {
      fillColor: [41, 128, 185],
    },
  });

  const finalY = doc.lastAutoTable.finalY;

  // Summary Section
  doc.line(14, finalY + 8, 195, finalY + 8);

  doc.setFontSize(12);

  doc.text(
    `Subtotal: Rs. ${subtotal}`,
    14,
    finalY + 20
  );

  doc.text(
    "Shipping: Free",
    14,
    finalY + 30
  );

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);

  doc.text(
    `Total Amount: Rs. ${total}`,
    14,
    finalY + 42
  );

  doc.line(14, finalY + 50, 195, finalY + 50);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);

  doc.text(
    "Thank you for shopping with Patel Shop!",
    14,
    finalY + 62
  );

  doc.save(`Invoice-${order._id}.pdf`);
};
  const subtotal =
    order?.items?.reduce(
      (sum, item) => sum + (item.subtotal || 0),
      0
    ) || 0;

  const total = subtotal;

  const statusColor = {
    pending: "#f59e0b",
    approved: "#16a34a",
    rejected: "#dc2626",
  };

  if (loading)
    return <p style={center}>Loading order...</p>;

  if (error)
    return <p style={{ ...center, color: "red" }}>{error}</p>;

  return (
    <>
      {/* HEADER */}
      <section style={header}>
        <h2 style={{ margin: 0 }}>Order Details</h2>

      </section>

      {/* TABLE */}
      <section className="section-p1" style={{ paddingTop: "10px" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={table}>
            <thead style={thead}>
              <tr>
                <th style={th}>Image</th>
                <th style={th}>Product</th>
                <th style={th}>Brand</th>
                <th style={th}>Price</th>
                <th style={th}>Qty</th>
                <th style={th}>Subtotal</th>
                <th style={th}>Status</th>
                <th style={th}>Payment</th>
                
              </tr>
            </thead>

            <tbody>
              {order?.items?.map((item, index) => (
                <tr key={index} style={tr}>
                  <td style={td}>
                    <img
                      src={item.product?.product_image}
                      alt=""
                      style={img}
                    />
                  </td>

                  <td style={td}>{item.product?.product_name}</td>

                  <td style={td}>{item.product?.brand}</td>

                  <td style={td}>₹{item.product?.price}</td>

                  <td style={td}>{item.quantity}</td>

                  <td style={td}>₹{item.subtotal}</td>
                  

                  <td
                    style={{
                      ...td,
                      color: statusColor[order?.status],
                      fontWeight: "600",
                      textTransform: "capitalize",
                    }}
                  >
                    {order?.status}
                  </td>
                  <td style={td}>Online payment</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* SUMMARY */}
      {/* SUMMARY */}
<section style={summaryWrap}>
  <div style={card}>
    <h3 style={{ marginBottom: "15px" }}>Order Summary</h3>

    <div style={row}>
      <span>Subtotal</span>
      <span>₹{subtotal}</span>
    </div>

    <div style={row}>
      <span>Shipping</span>
      <span style={{ color: "green" }}>Free</span>
    </div>

    <div style={row}>
      <span>Payment Method</span>
      <span>Online Payment</span>
    </div>

    <div style={row}>
      <span>Status</span>
      <span
        style={{
          color: statusColor[order?.status],
          fontWeight: "600",
          textTransform: "capitalize",
        }}
      >
        {order?.status}
      </span>
    </div>

    <hr style={{ margin: "10px 0" }} />

    <div style={{ ...row, fontWeight: "bold", fontSize: "16px" }}>
      <span>Total</span>
      <span>₹{total}</span>
    </div>

    <button
      onClick={downloadInvoice}
      style={invoiceBtn}
    >
      📄 Download Bill
    </button>

    <p style={note}>Free shipping on all orders</p>
  </div>
</section>
    </>
  );
};

/* STYLES */

const center = {
  textAlign: "center",
  padding: "20px",
  color: "#666",
};

const header = {
  textAlign: "center",
  padding: "15px 10px",
  borderBottom: "1px solid #eee",
};

const invoiceBtn = {
  width: "100%",
  marginTop: "15px",
  padding: "12px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "15px",
  fontWeight: "600",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
  background: "#fff",
  borderRadius: "10px",
  overflow: "hidden",
  boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
};

const thead = {
  background: "#f8f8f8",
};

const th = {
  padding: "12px",
  textAlign: "left",
  fontSize: "14px",
};

const td = {
  padding: "12px",
  borderBottom: "1px solid #eee",
  fontSize: "14px",
};

const tr = {
  transition: "0.2s",
};

const img = {
  width: "45px",
  borderRadius: "6px",
};

const summaryWrap = {
  display: "flex",
  justifyContent: "center",
  marginTop: "25px",
};

const card = {
  width: "100%",
  maxWidth: "380px",
  background: "#fff",
  padding: "18px",
  borderRadius: "12px",
  boxShadow: "15px 15px 20px rgba(0,0,0,0.08)",
  
};

const row = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "8px",
  fontSize: "14px",
};

const note = {
  marginTop: "10px",
  fontSize: "12px",
  color: "#777",
  textAlign: "center",
};

export default OrderDetails;