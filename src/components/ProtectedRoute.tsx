import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ role, children }) => {
  // 1) LocalStorage hali o‘qilmagan → redirect qilmaymiz
  if (role === undefined) {
    return <div>Loading...</div>;
  }

  // 2) Login qilinmagan → login sahifasiga yo‘naltiramiz
  if (role === null) {
    return <Navigate to="/login" replace />;
  }

  // 3) Login qilingan → sahifani ko‘rsatamiz
  return children;
};

export default ProtectedRoute;
