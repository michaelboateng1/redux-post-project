import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = [
  {
    id: nanoid(),
    name: "Michael Boateng",
  },
  {
    id: nanoid(),
    name: "Blue Ivy",
  },
  {
    id: nanoid(),
    name: "Katrina",
  },
];

const authorsSlice = createSlice({
  name: "author",
  initialState,
});

export default authorsSlice.reducer;
