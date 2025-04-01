import { useState } from "react";

const SinglePost = ({ title, content }) => {
  const [isShowContent, setIsShowContent] = useState(false);

  let shortContent = `${content.substring(0, 100)}...`;

  const hundleShowContent = () => {
    setIsShowContent(!isShowContent);
  };

  return (
    <section className="post" onClick={hundleShowContent}>
      <h2 className="title">{title}</h2>
      <p className="content">{isShowContent ? content : shortContent}</p>
    </section>
  );
};

export default SinglePost;
