import React, { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [user, setUser] = useState({});

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/auth/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow">

        <div className="card-body">

          <h2 className="mb-4">My Profile</h2>

          <table className="table">

            <tbody>

              <tr>
                <th>Username</th>
                <td>{user.username}</td>
              </tr>

              <tr>
                <th>Email</th>
                <td>{user.email}</td>
              </tr>

              <tr>
                <th>Joined On</th>
                <td>
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : ""}
                </td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>
    </div>
  );
}

export default Profile;
import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div
      className="container text-center"
      style={{ marginTop: "120px" }}
    >
      <h1 className="display-1">404</h1>

      <h3>Page Not Found</h3>

      <p>
        The page you're looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="btn btn-primary"
      >
        Go Home
      </Link>

    </div>
  );
}

export default NotFound;
import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" />;
  }

  return children;
}

export default ProtectedRoute;