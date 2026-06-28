import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header>
      <Link to="/" className="logo">Indian Clothing</Link>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/category/Sarees">Sarees</Link></li>
          <li><Link to="/category/Kurtas">Kurtas</Link></li>
          <li><Link to="/category/Lehengas">Lehengas</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/cart">Cart</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;