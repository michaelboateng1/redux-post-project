import { useState } from "react";

const Content = ({ content }) => {
  const [isShowContent, setIsShowContent] = useState(false);

  let shortContent = `${content.substring(0, 100)}...`;

  const hundleShowContent = () => {
    setIsShowContent(!isShowContent);
  };

  return (
    <p className="content" onClick={hundleShowContent}>
      {isShowContent ? content : shortContent}
    </p>
  );
};

export default Content;
