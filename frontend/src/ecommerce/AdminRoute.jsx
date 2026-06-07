import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {

    const role = sessionStorage.getItem("role");
    console.log(typeof(role))

    
    if (!role) {
        return <Navigate to="/adminlogin" />;
    }

    // not admin
    if (role !== "admin") {
        return <Navigate to="/" />;
    }

    return children;
};

export default AdminRoute;