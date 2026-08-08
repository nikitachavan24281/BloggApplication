import { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function Dashboard() {

const navigate = useNavigate();
const [recentBlogs, setRecentBlogs] = useState([]);

const [stats, setStats] = useState({
  blogs: 0,
  views: 0,
  comments: 0,
  likes: 0
});

useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login");
  }

  const fetchStats = async () => {

    try {

      const response = await api.get("/dashboard/stats");

      console.log(response.data);

      setStats(response.data.stats);
      setRecentBlogs(response.data.recentBlogs);

    } catch(error) {

      console.log(error);

      if(error.response?.status === 401){
        navigate("/login");
      }

    }

  };


  fetchStats();


}, [navigate]);



 

  return (
   
<>
        <h1 className="text-4xl font-bold">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome back, Admin 👋
        </p>

        {/* Statistics Cards */}

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

  <div className="bg-white rounded-xl shadow-md p-6">
    <h3 className="text-gray-500">Total Blogs</h3>
    <p className="text-4xl font-bold text-indigo-600 mt-2">{stats.blogs}</p>
  </div>

  <div className="bg-white rounded-xl shadow-md p-6">
    <h3 className="text-gray-500">Views</h3>
    <p className="text-4xl font-bold text-green-600 mt-2">{stats.views}</p>
  </div>

  <div className="bg-white rounded-xl shadow-md p-6">
    <h3 className="text-gray-500">Comments</h3>
    <p className="text-4xl font-bold text-blue-600 mt-2">{stats.comments}</p>
  </div>

  <div className="bg-white rounded-xl shadow-md p-6">
    <h3 className="text-gray-500">Likes</h3>
    <p className="text-4xl font-bold text-orange-600 mt-2">{stats.likes}</p>
  </div>

</div>


        {/* Recent Blogs */}

<div className="bg-white rounded-xl shadow-md mt-10 p-6">

  <h2 className="text-2xl font-bold mb-6">
    Recent Blogs
  </h2>

  <table className="w-full">

    <thead>
      <tr className="border-b">
        <th className="text-left py-3">Title</th>
        <th className="text-left">Category</th>
        <th className="text-left">Status</th>
      </tr>
    </thead>

    <tbody>

{
  recentBlogs.map((blog)=>(
    
    <tr key={blog._id} className="border-b">

      <td className="py-4">
        {blog.title}
      </td>

      <td>
        {blog.category}
      </td>

      <td>
        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
          {blog.status}
        </span>
      </td>

    </tr>

  ))
}

</tbody>

  </table>

</div>







</>
   
  );
}

export default Dashboard;