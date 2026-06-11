import React from 'react'

const App = () => {

  const yourName = "Humera Hussain👋";
  const yourAim = "Aspiring React Deeloper";
  const funFact = "I love learning new technology 💻";

  return (
    <div style={{
      backgroundColor: "#f2f2f2",
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>

      <div style={{
        backgroundColor: "#e9e9e9",
        padding: "40px",
        borderRadius: "20px",
        width: "350px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        textAlign: "center"
      }}>

        <h1 style={{ fontSize: "250px",
          color: 'black'
         }}>
          Hello, I am {yourName}
        </h1>

        <h2 style={{ marginTop: "20px" }}>
          {yourAim}
        </h2>

        <p style={{
          marginTop: "20px",
          fontSize: "22px"
        }}>
          I'm currently learning how to build awesome UIs with React!
        </p>

        <p style={{
          marginTop: "20px",
          fontSize: "22px"
        }}>
          <strong>Fun Fact:</strong> {funFact}
        </p>

      </div>

    </div>
  )
}

export default App