import { nanoid } from "@reduxjs/toolkit";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addPost } from "../features/posts/postsSlice";

const AddPost = () => {
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const verifyPost = Boolean(title) && Boolean(content);

  const hundleSubmit = (e) => {
    e.preventDefault();

    if (verifyPost) {
      dispatch(addPost({ id: nanoid(), title, content }));
      setTitle("");
      setContent("");
    }
  };

  return (
    <form onSubmit={hundleSubmit}>
      <div className="input-container">
        <label htmlFor="title">Title: </label>
        <input type="text" name="title" id="title" placeholder="Enter your post title here..." value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className="input-container">
        <label htmlFor="content">Content: </label>
        <textarea name="content" id="content" placeholder="Enter your post content here..." value={content} onChange={(e) => setContent(e.target.value)}></textarea>
      </div>

      <button type="submit" disabled={!verifyPost}>
        Add Post
      </button>
    </form>
  );
};

export default AddPost;
