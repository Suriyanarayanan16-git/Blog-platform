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

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Dashboard() {

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchMyPosts();
  }, []);

  const fetchMyPosts = async () => {
    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/posts/myposts",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setPosts(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const deletePost = async (id) => {
    try {

      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/posts/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Post Deleted");

      fetchMyPosts();

    } catch (err) {
      alert("Unable to Delete");
    }
  };

  return (
    <div className="container mt-4">

      <div className="d-flex justify-content-between mb-4">

        <h2>My Dashboard</h2>

        <Link
          to="/create-post"
          className="btn btn-success"
        >
          Create New Post
        </Link>

      </div>

      {posts.length === 0 ? (
        <h4>No Posts Yet</h4>
      ) : (
        posts.map((post) => (
          <div className="card mb-3 shadow" key={post._id}>

            <div className="card-body">

              <h3>{post.title}</h3>

              <p>
                {post.content.substring(0, 150)}...
              </p>

              <Link
                to={`/edit-post/${post._id}`}
                className="btn btn-warning me-2"
              >
                Edit
              </Link>

              <button
                className="btn btn-danger"
                onClick={() => deletePost(post._id)}
              >
                Delete
              </button>

            </div>

          </div>
        ))
      )}

    </div>
  );
}

export default Dashboard;

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreatePost() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    content: "",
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

      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/posts",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Post Created Successfully");

      navigate("/dashboard");

    } catch (err) {

      alert(
        err.response?.data?.message ||
        "Unable to Create Post"
      );

    }

  };

  return (
    <div className="container mt-5">

      <div className="card shadow">

        <div className="card-body">

          <h2>Create Blog Post</h2>

          <form onSubmit={submitHandler}>

            <div className="mb-3">

              <label>Title</label>

              <input
                type="text"
                name="title"
                className="form-control"
                value={form.title}
                onChange={changeHandler}
                required
              />

            </div>

            <div className="mb-3">

              <label>Content</label>

              <textarea
                rows="10"
                name="content"
                className="form-control"
                value={form.content}
                onChange={changeHandler}
                required
              ></textarea>

            </div>

            <button className="btn btn-primary">
              Publish Post
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default CreatePost;