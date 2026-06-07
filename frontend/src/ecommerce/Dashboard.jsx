import React, { useState, useEffect } from "react";
import '../style1.css';

const Dashboard = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 400);

  const [formData, setFormData] = useState({
    product_name: "",
    brand: "",
    price: "",
    category: "",
    description: "",
  });

  const [images, setImages] = useState([]);
  const [file, setFile] = useState(null);

  // Responsive check
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 400);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Handle inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // File select
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // Add image preview
  const handleAddImage = () => {
    if (file) {
      const imageURL = URL.createObjectURL(file);

      setImages([
        ...images,
        {
          file,
          preview: imageURL,
        },
      ]);

      setFile(null);
    }
  };

  // Delete image
  const handleDelete = (index) => {
    const updated = [...images];
    updated.splice(index, 1);
    setImages(updated);
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const userId = sessionStorage.getItem("id");

    try {
      const res = await fetch(
        `http://localhost:5000/api/product/add-product/${userId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            product_name: formData.product_name,
            product_image: formData.product_image,
            price: formData.price,
            category: formData.category,
            star: formData.star || 4,
            brand: formData.brand,
          }),
        }
      );

      const data = await res.json();
      console.log(data);

      alert("Product added successfully");

      setFormData({
        product_name: "",
        brand: "",
        price: "",
        category: "",
        description: "",
        product_image: "",
        star: "",
      });

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="dashboard-container">
      <h2 className="title">Add Product</h2>

      <form className="product-form" onSubmit={handleSubmit}>
        {/* Inputs */}
        <input
          className="input-box"
          type="text"
          name="product_name"
          placeholder="Product Name"
          value={formData.product_name}
          onChange={handleChange}
        />

        <input
          className="input-box"
          type="text"
          name="brand"
          placeholder="Brand"
          value={formData.brand}
          onChange={handleChange}
        />

        <input
          className="input-box"
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
        />

        <select
          className="input-box"
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="">Select Category</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        <textarea
          className="textarea-box"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        />

        {/* Upload row */}
        <input
          className="input-box"
          type="text"
          name="product_image"
          placeholder="Image"
          value={formData.product_image}
          onChange={handleChange}
        />

        {/* Image preview */}
        <div className="image-grid">
          {images.map((img, index) => (
            <div className="image-card" key={index}>
              <img src={img.preview} alt="preview" />
              <button
                type="button"
                className="delete-btn"
                onClick={() => handleDelete(index)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        {/* Submit */}
        <button type="submit" className="submit-btn">
          Submit Product
        </button>
      </form>
    </div>
  );
};

export default Dashboard;