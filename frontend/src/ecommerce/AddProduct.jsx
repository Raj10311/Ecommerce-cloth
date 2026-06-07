import React, { useState } from "react";
import axios from "axios";

const AddProduct = () => {
  const [form, setForm] = useState({
    product_name: "",
    price: "",
    brand: "",
    product_image: "",
    category: "male"
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await axios.post("/api/admin/product", form);

      alert("Product added successfully!");

      setForm({
        product_name: "",
        price: "",
        brand: "",
        product_image: "",
        category: "male"
      });

    } catch (err) {
      alert("Error adding product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Add New Product</h2>
        <p style={styles.subtitle}>Create products for your store</p>

        <form onSubmit={handleSubmit} style={styles.form}>

          <input
            name="product_name"
            placeholder="Product Name"
            value={form.product_name}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            name="price"
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            name="brand"
            placeholder="Brand"
            value={form.brand}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            name="product_image"
            placeholder="Image URL"
            value={form.product_image}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Adding..." : "Add Product"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default AddProduct;

const styles = {
  page: {
    marginLeft: "200px",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)"
  },

  card: {
    width: "420px",
    padding: "30px",
    borderRadius: "15px",
    background: "#fff",
    boxShadow: "0 15px 35px rgba(0,0,0,0.1)"
  },

  title: {
    textAlign: "center",
    marginBottom: "5px",
    fontSize: "22px"
  },

  subtitle: {
    textAlign: "center",
    fontSize: "13px",
    color: "#777",
    marginBottom: "20px"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },

  input: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    fontSize: "14px",
    outline: "none",
    transition: "0.2s"
  },

  button: {
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "#111",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.2s"
  }
};