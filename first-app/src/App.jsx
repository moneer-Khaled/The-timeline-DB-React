import React, { useEffect, useState } from "react";
import axios from "axios";
 import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [comments, setComments] = useState({});

  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://localhost:2500/");
      setPosts(res.data.posts || []);
    } catch (err) {
      console.error("Failed to fetch posts", err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleAddPost = async (e) => {
    e.preventDefault();
    if (newPost.length < 25) {
      alert("Post must be at least 25 characters");
      return;
    }
    try {
      await axios.post("http://localhost:2500/Add", { title: newPost });
      setNewPost("");
      fetchPosts();
    } catch (err) {
      console.error("Failed to add post", err);
    }
  };

  const handleAddComment = async (e, postId) => {
    e.preventDefault();
    const comment = comments[postId];
    if (!comment || comment.length < 25) {
      alert("Comment must be at least 25 characters");
      return;
    }
    try {
      await axios.post(`http://localhost:2500/Comment/${postId}`, {
        commentBody: comment
      });
      setComments({ ...comments, [postId]: "" });
      fetchPosts();
    } catch (err) {
      console.error("Failed to add comment", err);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>Timeline</h1>
      </header>

      <h4 className="post-btn">Post a message</h4>
      <form onSubmit={handleAddPost}>
        <input
          type="text"
          name="title"
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
          required
          minLength={25}
        />
        <button type="submit" className="post-btn">Post a message</button>
      </form>

      <hr />

      {posts.map((post) => (
        <div className="post" key={post._id}>
          <h3>{post.title}</h3>

          {post.commentId && post.commentId.map((comment) => (
            <div className="comment" key={comment._id}>
              {comment.commentBody}
            </div>
          ))}

          <form onSubmit={(e) => handleAddComment(e, post._id)}>
            <h5>Post a comment</h5>
            <input
              type="text"
              name="commentBody"
              value={comments[post._id] || ""}
              onChange={(e) =>
                setComments({ ...comments, [post._id]: e.target.value })
              }
              required
              minLength={25}
            />
            <button className="comment-btn" type="submit">Add Comment</button>
          </form>
        </div>
      ))}
    </div>
  );
}

export default App;
