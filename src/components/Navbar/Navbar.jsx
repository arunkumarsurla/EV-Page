import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1 className="nav-logo">AK-VOLT ⚡</h1>
      <ul className="nav-menu">
        <li>Home</li>
        <li>Features</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
      <button className="nav-btn">Get Started</button>
    </nav>
  );
};

export default Navbar;
