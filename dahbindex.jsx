import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    content: "",
  });

  useEffect(() => {
    fetchPost();
  }, []);

  const fetchPost = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/posts/${id}`
      );

      setForm({
        title: res.data.title,
        content: res.data.content,
      });
    } catch (err) {
      console.log(err);
    }
  };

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

      await axios.put(
        `http://localhost:5000/api/posts/${id}`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Post Updated Successfully");

      navigate("/dashboard");
    } catch (err) {
      alert("Unable to Update Post");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-body">

          <h2>Edit Blog Post</h2>

          <form onSubmit={submitHandler}>

            <div className="mb-3">
              <label>Title</label>

              <input
                type="text"
                className="form-control"
                name="title"
                value={form.title}
                onChange={changeHandler}
              />
            </div>

            <div className="mb-3">
              <label>Content</label>

              <textarea
                rows="10"
                className="form-control"
                name="content"
                value={form.content}
                onChange={changeHandler}
              ></textarea>
            </div>

            <button className="btn btn-primary">
              Update Post
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default EditPost;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function PostDetails() {
  const { id } = useParams();

  const [post, setPost] = useState({});
  const [comments, setComments] = useState([]);
  const [comment, setComment] = useState("");

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, []);

  const fetchPost = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/posts/${id}`
    );

    setPost(res.data);
  };

  const fetchComments = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/posts/${id}/comments`
    );

    setComments(res.data);
  };

  const submitComment = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        `http://localhost:5000/api/posts/${id}/comments`,
        { comment },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setComment("");

      fetchComments();
    } catch (err) {
      alert("Login Required");
    }
  };

  return (
    <div className="container mt-4">

      <div className="card shadow mb-4">

        <div className="card-body">

          <h2>{post.title}</h2>

          <p>{post.content}</p>

          <small>
            Author :
            {" "}
            {post.author?.username}
          </small>

        </div>

      </div>

      <h3>Comments</h3>

      <textarea
        className="form-control"
        rows="3"
        placeholder="Write a comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      ></textarea>

      <button
        className="btn btn-success mt-2"
        onClick={submitComment}
      >
        Add Comment
      </button>

      <div className="mt-4">

        {comments.length === 0 ? (
          <p>No Comments Yet.</p>
        ) : (
          comments.map((item) => (
            <div
              key={item._id}
              className="card mb-2"
            >
              <div className="card-body">

                <strong>
                  {item.user?.username}
                </strong>

                <p>{item.comment}</p>

              </div>
            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default PostDetails;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function MyPosts() {

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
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

  return (
    <div className="container mt-4">

      <h2 className="mb-4">
        My Blog Posts
      </h2>

      {posts.length === 0 ? (
        <h4>You haven't created any posts yet.</h4>
      ) : (
        posts.map((post) => (
          <div
            className="card mb-3 shadow"
            key={post._id}
          >

            <div className="card-body">

              <h3>{post.title}</h3>

              <p>
                {post.content.substring(0, 180)}...
              </p>

              <Link
                className="btn btn-primary"
                to={`/post/${post._id}`}
              >
                View
              </Link>

            </div>

          </div>
        ))
      )}

    </div>
  );
}

export default MyPosts;