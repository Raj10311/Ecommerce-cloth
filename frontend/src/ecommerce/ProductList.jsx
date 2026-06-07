import React, { useEffect, useState } from "react";
import axios from "axios";

const ProductList = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // FETCH PRODUCTS
    /*const fetchProducts = async () => {
        try {
            const response = await axios.get("http://localhost:5000/api/product/products");
            setProducts(response.data);
            setLoading(false);
        } catch (err) {
            console.log(err);
            setError("Error fetching products");
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);*/

    const fetchProducts = async () => {
    try {
        const user = sessionStorage.getItem("role");     

        if (user !== "admin") {
            setError("Access denied. Admin only.");
            setLoading(false);
            return;
        }

        const response = await axios.get(
            "http://localhost:5000/api/product/products"
        );

        setProducts(response.data);
        setLoading(false);

    } catch (err) {
        console.log(err);
        setError("Error fetching products");
        setLoading(false);
    }
};

useEffect(() => {
    fetchProducts();
}, []);

    // DELETE PRODUCT
    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/product/products/${id}`);

            // update UI instantly
            setProducts(products.filter((p) => p._id !== id));

        } catch (error) {
            console.log(error);
            alert("Failed to delete product");
        }
    };

    // UPDATE PRODUCT (redirect example)
    const handleUpdate = (id) => {
        window.location.href = `/update-product/${id}`;
    };

    return (
        <section className="section-p1">

            <h2>Product List</h2>

            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}

            <table width="100%">

                <thead>
                    <tr>
                        <td>Sr No</td>
                        <td>Image</td>
                        <td>Product Name</td>
                        <td>Price</td>
                        <td>Brand</td>
                        <td>Star</td>
                        <td>Category</td>
                        <td className="update">Update</td>
                        <td className="remove">Remove</td>
                    </tr>
                </thead>

                <tbody>

                    {products.length === 0 ? (
                        <tr>
                            <td colSpan="9" style={{ textAlign: "center", padding: "30px" }}>
                                No Products Found
                            </td>
                        </tr>
                    ) : (
                        products.map((product, index) => (
                            <tr key={product._id}>

                                {/* Sr No */}
                                <td>{index + 1}</td>

                                {/* Image */}
                                <td>
                                    <img
                                        src={product.product_image}
                                        alt="product"
                                        width="70"
                                    />
                                </td>

                                {/* Name */}
                                <td>{product.product_name}</td>

                                {/* Price */}
                                <td>${product.price}</td>

                                {/* Brand */}
                                <td>{product.brand}</td>

                                {/* Star */}
                                <td>{product.star}</td>

                                {/* Category */}
                                <td>{product.category}</td>

                                {/* Update */}
                                <td>
                                    <button className="update-btn"
                                        onClick={() => handleUpdate(product._id)}
                                        style={{
                                            padding: "7px 6px",
                                            background: "blue",
                                            color: "#fff",
                                            border: "none",
                                            cursor: "pointer",
                                            fontSize:"13px"

                                        }}
                                    >
                                        Update
                                    </button>
                                </td>

                                {/* Remove */}
                                <td>
                                    <button className="remove-btn"
                                        onClick={() => handleDelete(product._id)}
                                        style={{
                                            padding: "7px 6px",
                                            background: "red",
                                            color: "#fff",
                                            border: "none",
                                            cursor: "pointer",
                                            fontSize:"13px"
                                        }}
                                    >
                                        Remove
                                    </button>
                                </td>

                            </tr>
                        ))
                    )}

                </tbody>
            </table>
        </section>
    );
};

export default ProductList;