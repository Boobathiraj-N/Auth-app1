import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user"); // ❌ remove user
    navigate("/"); // 🔁 go to login
  };

  return (
    <div>
      <h1>Dashboard</h1>

      <h3>Welcome {user?.fullName} 👋</h3>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;