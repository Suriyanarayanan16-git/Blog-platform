import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h3>Blog Platform</h3>
        <p>Share your thoughts with the world.</p>

        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/dashboard">Dashboard</a>
          <a href="/profile">Profile</a>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} Blog Platform. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/posts");
      setPosts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container mt-4">

      <h2 className="mb-4 text-center">
        Latest Blog Posts
      </h2>

      {posts.length === 0 ? (
        <h4>No Posts Found</h4>
      ) : (
        posts.map((post) => (
          <div className="card mb-3 shadow" key={post._id}>
            <div className="card-body">

              <h3>{post.title}</h3>

              <p>
                {post.content.substring(0, 200)}...
              </p>

              <small>
                By {post.author?.username}
              </small>

              <br />

              <Link
                className="btn btn-primary mt-3"
                to={`/post/${post._id}`}
              >
                Read More
              </Link>

            </div>
          </div>
        ))
      )}

    </div>
  );
}

export default Home;
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const changeHandler = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      localStorage.setItem("token", res.data.token);

      alert("Login Successful");

      navigate("/dashboard");

    } catch (err) {

      alert(
        err.response?.data?.message || "Login Failed"
      );

    }

  };

  return (
    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-6">

          <div className="card shadow">

            <div className="card-body">

              <h2 className="text-center mb-4">
                Login
              </h2>

              <form onSubmit={submitHandler}>

                <div className="mb-3">

                  <label>Email</label>

                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={form.email}
                    onChange={changeHandler}
                    required
                  />

                </div>

                <div className="mb-3">

                  <label>Password</label>

                  <input
                    type="password"
                    className="form-control"
                    name="password"
                    value={form.password}
                    onChange={changeHandler}
                    required
                  />

                </div>

                <button
                  className="btn btn-primary w-100"
                >
                  Login
                </button>

              </form>

              <p className="mt-3 text-center">

                Don't have an account?

                <Link to="/register">
                  {" "}Register
                </Link>

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;