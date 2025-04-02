import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = [
  {
    id: 1,
    timeStamp: `${new Date().toDateString()} ${new Date().toLocaleTimeString()} `,
    title: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti, ea!",
    content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora nostrum, voluptates eligendi mollitia sit obcaecati itaque, libero reiciendis, unde rerum eum! Possimus repellendus architecto quibusdam nisi earum, iure inventore ipsam maiores, tenetur et nobis dolor? Quo aliquid, velit tenetur porro dicta officia eaque distinctio rem doloribus accusantium corporis pariatur unde.",
    reactions: {
      like: 0,
      heart: 0,
      celebrate: 0,
      funny: 0,
    },
  },
  {
    id: 2,
    timeStamp: `${new Date().toDateString()} ${new Date().toLocaleTimeString()} `,
    title: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam necessitatibus similique repellendus odit veniam reiciendis repellat vero, dignissimos eveniet dolor sed officiis, adipisci optio rerum.",
    reactions: {
      like: 0,
      heart: 0,
      celebrate: 0,
      funny: 0,
    },
  },
];

const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    addPost: {
      reducer(state, action) {
        state.push(action.payload);
      },

      prepare(title, content, author) {
        return {
          payload: {
            id: nanoid(),
            title,
            content,
            author,
            timeStamp: `${new Date().toDateString()} ${new Date().toLocaleTimeString()}`,
            reactions: {
              like: 0,
              heart: 0,
              celebrate: 0,
              funny: 0,
            },
          },
        };
      },
    },

    updateReaction: (state, action) => {
      const { id, reaction } = action.payload;
      const getPost = state.find((post) => post.id === id);
      if (getPost) {
        getPost.reactions[reaction]++;
      }
    },
  },
});

export const { addPost, updateReaction } = postSlice.actions;

export default postSlice.reducer;
