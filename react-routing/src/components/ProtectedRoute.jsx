import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {

    const isLogin = localStorage.getItem("Islogin") === "true";
    if (!isLogin) {
        return <Navigate to='/Login' replace />
    }
    return children;
}

export default ProtectedRoute
