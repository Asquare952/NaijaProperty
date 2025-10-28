import { Link } from "react-router";

const Header = () => {
  return (
    <header>
      <div className="container header-contents">
        <div>
          <h2>NaijaProperties</h2>
        </div>
        <nav className="nav-links">
          <ul>
            <Link to="/">
              <li>Home</li>
            </Link>
            <Link to="/about">
              <li>About Us</li>
            </Link>
            <Link to="/villas">
              <li>Villas</li>
            </Link>
            <Link to="/contact">
              <li>Contact</li>
            </Link>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
