import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [role, setRole] = useState("student");

  const handleLogin = () => {

    if (role === "student") {
      navigate("/student");
    } else {
      navigate("/staff");
    }

  };

  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <h1>Smart Mess AI</h1>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
          style={styles.input}
        />

        <select
          value={role}
          onChange={(e)=>setRole(e.target.value)}
          style={styles.input}
        >

          <option value="student">Student</option>
          <option value="staff">Staff</option>

        </select>

        <button
          onClick={handleLogin}
          style={styles.button}
        >
          Login
        </button>

      </div>

    </div>

  );

}

const styles = {

container:{
display:"flex",
justifyContent:"center",
alignItems:"center",
height:"100vh",
background:"#f4f4f4"
},

card:{
background:"white",
padding:"40px",
borderRadius:"10px",
boxShadow:"0 0 10px gray",
width:"350px",
textAlign:"center"
},

input:{
width:"100%",
padding:"10px",
marginTop:"15px",
fontSize:"16px"
},

button:{
marginTop:"20px",
width:"100%",
padding:"12px",
background:"green",
color:"white",
border:"none",
fontSize:"18px",
cursor:"pointer"
}

};

export default Login;