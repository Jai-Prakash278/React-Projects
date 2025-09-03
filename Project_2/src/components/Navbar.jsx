import "../Styles/Navbar.css";
import logo from "../assets/logo.png"; 

function Navbar() {
  return (
    <div className="container">
      <nav className='navbar'>
        <div className="logo">
            <img className="img" src={logo} alt="logo" />
        </div>

        <ul className='nav-links'>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
