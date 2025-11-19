import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router';
import { auth, googleProvider } from '../../firebase';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import logo from '../../assets/esabLogo.jpg';

const Navbar = () => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [user, setUser] = useState(null);

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  // Track Firebase user state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // Google Sign In
  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error(err);
      alert("Login failed");
    }
  };

  // Sign Out
  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error(err);
    }
  };

  const activeClass = "text-[#235f7b] font-bold border-b-2 border-[#235f7b]";
  const defaultClass = "hover:text-[#235f7b]";

  const links = (
    <>
      <li><NavLink to="/" className={({ isActive }) => isActive ? activeClass : defaultClass}>Home</NavLink></li>
      <li><NavLink to="/about" className={({ isActive }) => isActive ? activeClass : defaultClass}>About</NavLink></li>
      <li><NavLink to="/membership" className={({ isActive }) => isActive ? activeClass : defaultClass}>Membership</NavLink></li>
      <li><NavLink to="/events" className={({ isActive }) => isActive ? activeClass : defaultClass}>Events</NavLink></li>
      <li><NavLink to="/gallary" className={({ isActive }) => isActive ? activeClass : defaultClass}>Gallary</NavLink></li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            {links}
          </ul>
        </div>
        <img className='w-20' src={logo} alt="logo" />
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>

      <div className="navbar-end flex items-center gap-2">
        {/* Theme Toggle */}
        <label className="flex cursor-pointer gap-2 items-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="5" />
            <path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
          </svg>
          <input type="checkbox" className="toggle" checked={theme === "dark"} onChange={toggleTheme} />
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        </label>

        {/* Auth */}
        {user ? (
          <div className="flex items-center gap-2">
            <img src={user.photoURL} alt="avatar" className="w-8 h-8 rounded-full" />
            <span className="font-medium">{user.displayName}</span>
            <button onClick={handleLogout} className="btn btn-sm btn-outline">Logout</button>
          </div>
        ) : (
          <button onClick={handleLogin} className="btn btn-primary">Sign In</button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
