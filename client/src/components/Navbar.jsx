import { Link, NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";


function Navbar() {

  const navigate = useNavigate();

  
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

        {/* Logo */}
        <h1
  onClick={() => navigate("/")}
  className="flex items-center text-l font-medium cursor-pointer"
>
  <img src="/favicons.svg" /><p className="text-3xl">Blogs</p>
</h1>

        {/* Navigation Links */}
        <div className="flex items-center gap-8 text-xl font-semibold">

         <NavLink
  to="/"
  className={({ isActive }) =>
    isActive
      ? "text-blue-600 font-bold"
      : "hover:text-blue-600 transition"
  }
>
  Home
</NavLink>

<NavLink
  to="/blog"
  className={({ isActive }) =>
    isActive
      ? "text-blue-600 font-bold"
      : "hover:text-blue-600 transition"
  }
>
  Blogs
</NavLink>

<div className="flex items-center gap-4">
          <button
  onClick={() => navigate("/login")}
  className="bg-indigo-600 text-white text-lg px-6 py-2 rounded-3xl hover:bg-indigo-700 transition"
>
  Login
</button>

          <NavLink
  to="/register"
  className="bg-indigo-600 text-white text-lg px-6 py-2 rounded-3xl hover:bg-indigo-700 transition"
>
  Register
</NavLink>
</div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;