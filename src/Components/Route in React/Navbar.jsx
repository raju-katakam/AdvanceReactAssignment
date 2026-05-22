import React, { useContext } from 'react'
import { NavLink } from "react-router-dom";
import { ThemeContext } from '../Context API/ThemeContext';

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <nav style={{ padding: "10px", backgroundColor: "#f0f0f0" }}>
      <NavLink to="/" style={{ marginRight: "15px" }}>
        Home
      </NavLink>

      <NavLink to="/about" style={{ marginRight: "15px" }}>
        About
      </NavLink>

      <NavLink to="/contact">
        Contact
      </NavLink>

    <div className="flex justify-end">
      <button
        onClick={toggleTheme}
        className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 "
      >
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>
    </div>
      <li>
      <NavLink to="/Employee">
        Employee
      </NavLink>
      </li>
    </nav>
      
      
  )
}

export default Navbar
