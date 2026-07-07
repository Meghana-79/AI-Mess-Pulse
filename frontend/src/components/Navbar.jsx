import { Link } from "react-router-dom";

function Navbar(){

return(

<nav style={styles.nav}>

<h2>🍽 Smart Hostel Mess AI</h2>

<div>

<Link style={styles.link} to="/student">Home</Link>

<Link style={styles.link} to="/feedback">Feedback</Link>

<Link style={styles.link} to="/staff">Staff</Link>

</div>

</nav>

)

}

const styles={

nav:{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
padding:"15px 30px",
background:"#2E7D32",
color:"white"
},

link:{
marginLeft:"20px",
color:"white",
textDecoration:"none",
fontWeight:"bold"
}

}

export default Navbar;