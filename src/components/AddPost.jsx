import { nanoid } from "@reduxjs/toolkit";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addPost } from "../features/posts/postsSlice";

const AddPost = () => {
  const dispatch = useDispatch();
  const authors = useSelector((store) => store.authors);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");

  const verifyPost = Boolean(title.trim()) && Boolean(content.trim()) && Boolean(author);

  const hundleSubmit = (e) => {
    e.preventDefault();

    if (verifyPost) {
      dispatch(
        addPost({
          id: nanoid(),
          title,
          content,
          author,
          timeStamp: `${new Date().toDateString()} ${new Date().toLocaleTimeString()} `,
        })
      );
      setTitle("");
      setContent("");
      setAuthor("");
    }
  };

  const hundleAuthourChange = (e) => {
    setAuthor(e.target.value);
  };

  return (
    <form onSubmit={hundleSubmit}>
      <div className="input-container">
        <label htmlFor="author">Author: </label>
        <select name="author" id="author" onChange={hundleAuthourChange}>
          <option value=""></option>
          {authors.map((author) => {
            return (
              <option value={author.name} key={author.id}>
                {author.name}
              </option>
            );
          })}
        </select>
      </div>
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
