function App() {

  let movieTitle = "Interstellar";
  let releaseYear = 2014;

  const currentYear = new Date().getFullYear();
  const yearsSinceRelease = currentYear - releaseYear;

  return (
    <div
      style={{
        backgroundColor: "#e5e5e5",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "#111",
          color: "white",
          padding: "40px",
          borderRadius: "25px",
          width: "3500px",
          fontFamily: "sans-serif",
        }}
      >
        <h1 style={{color: "white"}}>
          {movieTitle} ({releaseYear})
        </h1>

        <h2 style={{ fontStyle: "italic", fontWeight: "normal", color:"white"}}>
          Mankind was born on Earth. It was never meant to die here.
        </h2>

        <p style={{span: "inline"}}>
          It explores time, love, and science in a deeply emotional way.
        </p>

        <p>
          It’s been {yearsSinceRelease} years since it was released!
        </p>
      </div>
    </div>
  );
}

export default App;