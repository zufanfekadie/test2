const App = () => {

  
  const [fullName, setFullName] = React.useState("");

 
  const [submitted, setSubmitted] = React.useState(false);

  
  const handleSubmit = () => {
    if(fullName === ""){
      alert("Please enter your full name");
      return;
    }
    setSubmitted(true);
  };

  
  if(submitted){
    return (
      <div style={containerStyle}>
        <h1>Welcome</h1>
        <h2>{fullName}</h2>
      </div>
    );
  }

  
  return (
    <div style={containerStyle}>
      <h1>Sign Up</h1>

      <input 
        type="text" 
        placeholder="Full Name" 
        style={inputStyle}
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
      />

      <input type="text" placeholder="Username" style={inputStyle} />
      <input type="tel" placeholder="Phone Number" style={inputStyle} />
      <input type="email" placeholder="Email" style={inputStyle} />
      <input type="text" placeholder="Location" style={inputStyle} />
      <input type="date" style={inputStyle} />
      <input type="password" placeholder="Password" style={inputStyle} />

      <button style={buttonStyle} onClick={handleSubmit}>
        Sign Up
      </button>
    </div>
  );
};



const containerStyle = {
  width: "300px",
  margin: "50px auto",
  textAlign: "center",
  fontFamily: "Arial, sans-serif",
};

const inputStyle = {
  display: "block",
  width: "100%",
  margin: "10px 0",
  padding: "10px",
  borderRadius: "5px",
  border: "1px solid #ccc",
};

const buttonStyle = {
  padding: "10px",
  width: "100%",
  background: "#4caf50",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};



const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);