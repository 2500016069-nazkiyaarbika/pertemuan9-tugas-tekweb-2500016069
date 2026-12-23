import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="brand-logo">
        tripify<span>.</span>
      </NavLink>

      <div className="nav-links">
        <NavLink to="/" end className="nav-link">Home</NavLink>
        <NavLink to="/tickets" className="nav-link">Eksplorasi</NavLink>
        <NavLink to="/bookings" className="nav-link">Pesanan Saya</NavLink>
        <NavLink to="/about" className="nav-link">About</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;