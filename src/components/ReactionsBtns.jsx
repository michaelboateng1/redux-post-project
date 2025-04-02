import { useDispatch } from "react-redux";
import { updateReaction } from "../features/posts/postsSlice";

const reactionEmojis = {
  like: "👍",
  celebrate: "👏",
  funny: "🤣",
  heart: "❤️",
};

const ReactionsBtns = ({ reactions, id }) => {
  const dispatch = useDispatch();

  return (
    <div className="reaction-container">
      {Object.entries(reactions).map(([reaction, value], i) => {
        return (
          <button type="button" className="reactionBtn" key={i} onClick={() => dispatch(updateReaction({ id, reaction }))}>
            {reactionEmojis[reaction]} {value}
          </button>
        );
      })}
    </div>
  );
};

export default ReactionsBtns;
