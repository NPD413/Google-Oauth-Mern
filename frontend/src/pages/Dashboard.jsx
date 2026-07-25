import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    console.log("Dashboard loaded");

    axios
      .get("http://localhost:5000/auth/user", {
        withCredentials: true,
      })
      .then((res) => {
        console.log("SUCCESS:", res);
        setUser(res.data);
      })
      .catch((err) => {
        console.log("ERROR:", err);

        // Redirect to login if not authenticated
        window.location.href = "/";
      });
  }, []);

  if (!user) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="container">
      <div className="card">
        <img src={user.picture} alt="Profile" />

        <h1>{user.name}</h1>

        <p>{user.email}</p>

        <h3>✅ Logged in with Google</h3>

        <button
          onClick={() => {
            window.location.href = "http://localhost:5000/auth/logout";
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
