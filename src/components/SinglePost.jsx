import { useState } from "react";

const SinglePost = ({ title, content, author }) => {
  const [isShowContent, setIsShowContent] = useState(false);

  let shortContent = `${content.substring(0, 100)}...`;

  const hundleShowContent = () => {
    setIsShowContent(!isShowContent);
  };

  // console.log(author);

  return (
    <section className="post" onClick={hundleShowContent}>
      <h2 className="title">{title}</h2>
      <p className="content">{isShowContent ? content : shortContent}</p>
      <p className="post-details">
        <span>post by {author || "Anonymous User"}</span>
      </p>
    </section>
  );
};

export default SinglePost;
