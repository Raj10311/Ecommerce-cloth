import { Navigate } from "react-router-dom";

const UserRoute = ({ children }) => {

    const user = sessionStorage.getItem("role");

    
    if (!user) {
        return <Navigate to="/login" />;
    }

    
    if (user.role === "user") {
        return <Navigate to="/shop" />;
    }

    return children;
};

export default UserRoute;