import Post from "./Post";
function App() {

  return (
    <div
      style={{
        backgroundColor: "#f0f0f0",
        minHeight: "100vh",
        padding: "40px",
      }}
    >

      <h1 style={{ fontSize: "50px" }}>
        Mini Image Feed
      </h1>

      <Post
        author="Vinay"
        image = "/poster.jpeg"
      />

      <Post
        author="Tushar"
        image = "/poster1.jpeg"
      />

<Post 
author="Asiya"
image = "/poster2.jpeg"
/>
    </div>
  );
}

export default App;