import ReactionsBtns from "./ReactionsBtns";
import PostDetails from "./PostDetails";
import Content from "./Content";

const SinglePost = ({ title, content, author, timeStamp, reactions, id }) => {
  return (
    <section className="post">
      <h2 className="title">{title}</h2>
      <Content content={content} />
      <PostDetails author={author} timeStamp={timeStamp} />
      <ReactionsBtns reactions={reactions} id={id} />
    </section>
  );
};

export default SinglePost;
