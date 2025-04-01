import AllPosts from "./components/AllPosts";
import AddPost from "./components/AddPost";

const App = () => {
  return (
    <>
      <header>
        <AddPost />
      </header>
      <main>
        <AllPosts />
      </main>
    </>
  );
};

export default App;
