const App = () => {

  
  const correctEmail = "test@gmail.com";
  const correctPassword = "12345";
  const fullName = "Abenezer Amanuel";

  
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [loggedIn, setLoggedIn] = React.useState(false);

  
  const handleLogin = () => {
    if(email === "" || password === ""){
      setError("Please fill all fields");
      return;
    }

    if(email === correctEmail && password === correctPassword){
      setLoggedIn(true);
      setError("");
    } else {
      setError("Invalid email or password");
    }
  };

  
  if(loggedIn){
    return (
      <div style={containerStyle}>
        <h1>Welcome</h1>
        <h2>{fullName}</h2>
      </div>
    );
  }

  
  return (
    <div style={containerStyle}>
      <h1>Login</h1>

      <input 
        type="email" 
        placeholder="Email" 
        style={inputStyle}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input 
        type="password" 
        placeholder="Password" 
        style={inputStyle}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button style={buttonStyle} onClick={handleLogin}>
        Login
      </button>

      <p style={{color: "red"}}>{error}</p>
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