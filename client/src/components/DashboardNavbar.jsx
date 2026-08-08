import { FaSearch, FaBell, FaUserCircle } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function DashboardNavbar() {

    const [openProfile, setOpenProfile] = useState(false);

    const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("token");
  navigate("/login");
};

  return (
    <div className="bg-white shadow-sm rounded-xl px-6 py-4 flex items-center justify-between mb-8">

      {/* Search */}

      <div className="relative w-80">

        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

        <input
          type="text"
          placeholder="Search..."
          className="w-full border rounded-lg py-2 pl-11 pr-4 outline-none focus:border-indigo-500"
        />

      </div>

      {/* Right Side */}

      <div className="flex items-center gap-6">

        <button className="relative">
          <FaBell size={22} className="text-gray-600 hover:text-indigo-600" />

          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            3
          </span>
        </button>

       <div className="relative">

  <div
    onClick={() => setOpenProfile(!openProfile)}
    className="flex items-center gap-3 cursor-pointer"
  >
    <FaUserCircle size={38} className="text-indigo-600" />

    <div>
      <p className="font-semibold">Admin</p>
      <p className="text-sm text-gray-500">Administrator</p>
    </div>
  </div>

  {openProfile && (
    <div className="absolute right-0 mt-3 w-52 bg-white rounded-xl shadow-lg border overflow-hidden">

      <button className="w-full text-left px-5 py-3 hover:bg-gray-100 transition">
        👤 My Profile
      </button>

      <button className="w-full text-left px-5 py-3 hover:bg-gray-100 transition">
        ⚙️ Settings
      </button>

      <button onClick={handleLogout} className=" flex items-center w-full text-left px-5 py-3 text-red-600 hover:bg-red-50 transition">
        
        <FiLogOut size={20} /> Logout
      </button>

    </div>
  )}

</div>

      </div>

    </div>
  );
}

export default DashboardNavbar;