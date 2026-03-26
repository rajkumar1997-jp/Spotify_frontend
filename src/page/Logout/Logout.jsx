import { useNavigate } from "react-router-dom";
import "./Logout.css";

function LogoutButton() {

  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.removeItem("user");   // remove login data

    alert("Logged out successfully");

    navigate("/login");                // redirect to login page
  };

  return (
    <button onClick={handleLogout} className="logout-btn">
      Logout
    </button>
  );
}

export default LogoutButton;
