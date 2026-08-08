import { useEffect, useState } from "react";
import api from "../api/axios";

function UserDashboard() {
  const [stats, setStats] = useState({
    blogs: 0,
    published: 0,
    comments: 0,
    views: 0,
  });

  const [recentBlogs, setRecentBlogs] = useState([]);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await api.get("/user/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        setStats(data.stats);
        setRecentBlogs(data.recentBlogs);
      }

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>

      <h1 className="text-4xl font-bold">
        User Dashboard
      </h1>

      <p className="text-gray-500 mt-2">
        Welcome back.
      </p>

      <div className="grid grid-cols-4 gap-6 mt-8">

  <div className="bg-white rounded-xl shadow p-6">
    <h3 className="text-gray-500">Blogs</h3>
    <h1 className="text-3xl font-bold mt-2">
      {stats.blogs}
    </h1>
  </div>

  <div className="bg-white rounded-xl shadow p-6">
    <h3 className="text-gray-500">Published</h3>
    <h1 className="text-3xl font-bold mt-2">
      {stats.published}
    </h1>
  </div>

  <div className="bg-white rounded-xl shadow p-6">
    <h3 className="text-gray-500">Comments</h3>
    <h1 className="text-3xl font-bold mt-2">
      {stats.comments}
    </h1>
  </div>

  <div className="bg-white rounded-xl shadow p-6">
    <h3 className="text-gray-500">Views</h3>
    <h1 className="text-3xl font-bold mt-2">
      {stats.views}
    </h1>
  </div>

</div>

<div className="bg-white rounded-xl shadow mt-8 p-6">

  <h2 className="text-2xl font-semibold mb-5">
    Recent Blogs
  </h2>

  <table className="w-full">

    <thead>

      <tr className="border-b">

        <th className="text-left py-3">
          Title
        </th>

        <th className="text-left">
          Category
        </th>

        <th className="text-left">
          Status
        </th>

      </tr>

    </thead>

    <tbody>

      {recentBlogs.map((blog) => (

        <tr
          key={blog._id}
          className="border-b"
        >

          <td className="py-4">
            {blog.title}
          </td>

          <td>
            {blog.category}
          </td>

          <td>
            {blog.status}
          </td>

        </tr>

      ))}

    </tbody>

  </table>

</div>

    </div>
  );
}

export default UserDashboard;