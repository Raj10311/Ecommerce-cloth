import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';


const Signup = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        location: "",
        password: "",
        role: "user"
    });

    const [message, setMessage] = useState("");

    // handle input change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // handle form submit
    const handleSubmit = async (e) => {
        e.preventDefault();


        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/signup",
                formData
            );

            setMessage(response.data.message);

            // redirect after success
            if (response.data.message === "Signup successful") {
                setTimeout(() => {
                    navigate("/login");
                }, 1000);
            }

        } catch (error) {
            console.log(error);
            setMessage("Error connecting to server");
        }
    };
    return (



        <>
            

            {/* Signup */}
            <section id="signup" className="section-p1 section-m1">
                <div className="signup-text">
                    <h4>Create Your Account</h4>
                    <p>Join us today! Get updates, special offers, and more.</p>
                </div>

                <div className="signup-form">

                    <form onSubmit={handleSubmit}>

                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            name="location"
                            placeholder="Location"
                            value={formData.location}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />

                        {/* 👇 Role Dropdown */}
                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>

                        <button type="submit" className="normal">Sign Up</button>

                    </form>            <p>
                        Already have an account? <Link to="/login">Login here</Link>
                    </p>

                    <p style={{ color: "green" }}>{message}</p>

                </div>

            </section>

            
            
        </>
    )
}

export default Signup