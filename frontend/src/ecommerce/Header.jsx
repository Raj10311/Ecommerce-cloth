import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import "../style.css";

const Header = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(
        sessionStorage.getItem("id") !== null
    );

    const [role, setRole] = useState(sessionStorage.getItem("role"));

    useEffect(() => {
        const updateAuth = () => {
            setIsLoggedIn(sessionStorage.getItem("id") !== null);
            setRole(sessionStorage.getItem("role"));
        };

        window.addEventListener("authChange", updateAuth);

        return () => {
            window.removeEventListener("authChange", updateAuth);
        };
    }, []);

    const handleLogout = () => {
        sessionStorage.removeItem("id");
        sessionStorage.removeItem("role");

        setIsLoggedIn(false);
        setRole(null);

        window.dispatchEvent(new Event("authChange"));
    };

    return (
        <section id="header">
            <a href="#">
                <img src="img/logo.png" className="logo" alt="" />
            </a>

            <div>
                <ul id="navbar">

                    {/* Common */}
                    <li>
                        <NavLink to="/" end>
                            Home
                        </NavLink>
                    </li>

                    {/* USER MENU */}
                    {isLoggedIn && role === "user" && (
                        <>
                            <li>
                                <NavLink to="/shop">
                                    Shop
                                </NavLink>
                            </li>

                            <li>
                                <NavLink to="/cart">
                                    Cart
                                </NavLink>
                            </li>

                            <li>
                                <NavLink to="/history">
                                    Order History
                                </NavLink>
                            </li>
                        </>
                    )}

                    {/* ADMIN MENU */}
                    {isLoggedIn && role === "admin" && (
                        <>
                            <li>
                                <NavLink to="/dashboard">
                                    Dashboard
                                </NavLink>
                            </li>

                            <li>
                                <NavLink to="/productlist">
                                    Product List
                                </NavLink>
                            </li>

                            <li>
                                <NavLink to="/userlist">
                                    User List
                                </NavLink>
                            </li>

                            <li>
                                <NavLink to="/adminorder">
                                    Orders
                                </NavLink>
                            </li>
                        </>
                    )}

                    {/* GUEST MENU */}
                    {!isLoggedIn && (
                        <>
                            <li>
                                <NavLink to="/signup">
                                    Signup
                                </NavLink>
                            </li>

                            <li>
                                <NavLink to="/login">
                                    Login
                                </NavLink>
                            </li>

                            <li>
                                <NavLink to="/adminlogin">
                                    Admin
                                </NavLink>
                            </li>
                        </>
                    )}

                    {/* LOGOUT */}
                    {isLoggedIn && (
                        <li>
                            <NavLink to="/" onClick={handleLogout}>
                                Logout
                            </NavLink>
                        </li>
                    )}

                    {/* ICONS */}
                    <li id="lg-bag">
                        <i className="fa-solid fa-shop"></i>
                    </li>

                    <li>
                        <i className="fa fa-times" id="close"></i>
                    </li>
                </ul>
            </div>

            {/* MOBILE */}
            <div id="mobile">
                <i className="fa-solid fa-shop"></i>
                <i id="bar" className="fas fa-outdent"></i>
            </div>
        </section>
    );
};

export default Header;