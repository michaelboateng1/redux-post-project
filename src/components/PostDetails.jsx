const PostDetails = ({ author, timeStamp }) => {
  return (
    <p className="post-details">
      <span>post by {author || "Anonymous User"}</span>
      <span>{timeStamp}</span>
    </p>
  );
};

export default PostDetails;
