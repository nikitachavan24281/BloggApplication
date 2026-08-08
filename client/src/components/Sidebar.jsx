import { NavLink } from "react-router-dom";
import { FiLogOut } from "react-icons/fi";
import { FiChevronRight } from "react-icons/fi";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

function Sidebar() {

  const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("token");
  navigate("/login");
};

  return (
    <div className="w-64 bg-white shadow-lg p-6">

      <h2 className="text-3xl font-bold text-indigo-600 mb-10">
        AI Blog
      </h2>

      <nav className="flex flex-col gap-4">

         <NavLink
          to="/"
          className=" flex items-center gap-19 p-3 rounded-lg hover:bg-indigo-100"
        >
          🏠 Home  <FiChevronRight size={16} />
        </NavLink>

        <NavLink
          to="/dashboard"
          className="flex items-center gap-15 p-3 rounded-lg hover:bg-indigo-100"
        >
          📊 Dashboard <FiChevronRight size={16} /> 
        </NavLink>

            <NavLink
        to="/dashboard/blogs"
        className="flex items-center gap-19 p-3 rounded-lg hover:bg-indigo-100"
        >
         { /*<img src={assets.list_icon} className="min-w-4 w-5"></img>*/}
        📝 Blogs <FiChevronRight size={16} />
        </NavLink>

        <NavLink
            to="/dashboard/add-blog"
            className="flex items-center gap-19 p-3 rounded-lg hover:bg-indigo-100"
            >
            ➕ Add Blog <FiChevronRight size={16} />
        </NavLink>

        <NavLink
          to="/dashboard/comments"
          className="flex items-center gap-1 p-3 rounded-lg hover:bg-indigo-100"
        >
          <img src={assets.comment_icon} className="min-w-4 w-5"></img>
           Comments <FiChevronRight size={16} />
        </NavLink>

        <button onClick={handleLogout}
          className="flex items-center gap-1  p-3 rounded-lg hover:bg-indigo-100">
         
          <FiLogOut size={20} /> Logout <FiChevronRight size={16} />
        </button>
        

      </nav>

    </div>
  );
}

export default Sidebar;