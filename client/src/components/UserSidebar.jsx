import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaBlog,
  FaComments,
  FaPlusCircle,
  FaSignOutAlt,
  FaBookOpen,
} from "react-icons/fa";

function UserSidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
      isActive
        ? "bg-indigo-600 text-white"
        : "text-gray-700 hover:bg-gray-200"
    }`;

  return (
    <div className="w-64 bg-white shadow-lg flex flex-col justify-between">

      <div>

        <div className="text-2xl font-bold p-6 border-b">
          User Panel
        </div>

        <nav className="p-4 space-y-2">

            <NavLink
  to="/"
  className={({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg ${
      isActive
        ? "bg-indigo-600 text-white"
        : "text-gray-700 hover:bg-gray-100"
    }`
  }
>
  <FaHome />
  Home
</NavLink>

          <NavLink
            to="/user-dashboard"
            end
            className={linkClass}
          >
            <FaHome />
            Dashboard
          </NavLink>

          

          <NavLink
            to="/user-dashboard/blogs"
            className={linkClass}
          >
            <FaBlog />
            My Blogs
          </NavLink>

            <NavLink
  to="/user-dashboard/all-blogs"
  className={({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg ${
      isActive
        ? "bg-indigo-600 text-white"
        : "text-gray-700 hover:bg-gray-100"
    }`
  }
>
  <FaBookOpen />
  All Blogs
</NavLink>



          <NavLink
            to="/user-dashboard/comments"
            className={linkClass}
          >
            <FaComments />
            My Comments
          </NavLink>

          <NavLink
            to="/user-dashboard/create-blog"
            className={linkClass}
          >
            <FaPlusCircle />
            Create Blog
          </NavLink>

        </nav>
      </div>

      <div className="p-4 border-t">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-red-600 text-white hover:bg-red-700"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>

    </div>
  );
}

export default UserSidebar;