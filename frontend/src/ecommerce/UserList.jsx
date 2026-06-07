import React, { useEffect, useState } from "react";
import axios from "axios";
import '../style2.css';

const UserList = () => {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const id = sessionStorage.getItem("id"); 
    const fetchUsers = async () => {
        
        try {
            

            const response = await axios.get(
                `http://localhost:5000/api/UserRoute/allusers/${id}`
            ); 
            
            setUsers(response.data.users);
            setLoading(false);

        } catch (err) {
            console.log(err);
            setError("Error fetching users");
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    

    const handleDelete = async (userId) => {

        try {

            await axios.delete(
                `http://localhost:5000/api/UserRoute/deleteuser/${userId}`,
                {
                    data: { id } 
                }
            );

            setUsers(users.filter((u) => u._id !== userId));

        } catch (error) {
            console.log(error);
            alert("Failed to delete user");
        }
    };

    // ================= ROLE CHANGE =================

    const handleRoleChange = async (user) => {

        try {

            const newRole = user.role === "user" ? "admin" : "user";

            await axios.put(
                `http://localhost:5000/api/UserRoute/updateuser/${user._id}`,
                {
                    id, // logged-in user id
                    role: newRole
                }
            );

            setUsers(
                users.map((u) =>
                    u._id === user._id
                        ? { ...u, role: newRole }
                        : u
                )
            );

        } catch (error) {
            console.log(error);
            alert("Failed to update role");
        }
    };

    // ================= UI =================

    return (
    <div className="admin-container">

        <div className="admin-header">
            <h1>All Users</h1>
            <p>Manage users</p>
        </div>

        {loading && <h2 className="status-msg">Loading...</h2>}
        {error && <h2 className="error-msg">{error}</h2>}

        <div className="table-container">

            <table className="user-table">

                <thead>
                    <tr>
                        <th>Sr No</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Location</th>
                        <th>Role</th>
                        <th>Account Created</th>
                        <th>Update</th>
                        <th>Remove</th>
                    </tr>
                </thead>

                <tbody>

                    {users.length === 0 ? (

                        <tr>
                            <td colSpan="8" className="no-user">
                                No Users Found
                            </td>
                        </tr>

                    ) : (

                        users.map((user, index) => (

                            <tr key={user._id}>

                                <td>{index + 1}</td>

                                <td>
                                    <div className="user-info">
                                        <div className="avatar">
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>

                                        <span>{user.name}</span>
                                    </div>
                                </td>

                                <td>{user.email}</td>

                                <td>{user.location}</td>

                                <td>
                                    <span
                                        className={
                                            user.role === "admin"
                                                ? "role admin-role"
                                                : "role user-role"
                                        }
                                    >
                                        {user.role}
                                    </span>
                                </td>

                                <td>
                                    {new Date(user.createdAt).toLocaleDateString()}
                                </td>

                                <td>
                                    <button
                                        className="update-btn"
                                        onClick={() => handleRoleChange(user)}
                                    >
                                        Change Role
                                    </button>
                                </td>

                                <td>
                                    <button
                                        className="remove-btn"
                                        onClick={() => handleDelete(user._id)}
                                    >
                                        Delete
                                    </button>
                                </td>

                            </tr>

                        ))
                    )}

                </tbody>

            </table>

        </div>

    </div>
);
};

export default UserList;