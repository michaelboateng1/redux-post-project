import { useSelector } from "react-redux";
import SinglePost from "./SinglePost";

const AllPosts = () => {
  const posts = useSelector((store) => store.posts);

  return (
    <article>
      <h1>All Posts</h1>

      {posts.map((post) => {
        return <SinglePost {...post} key={post.id} />;
      })}
    </article>
  );
};

export default AllPosts;
