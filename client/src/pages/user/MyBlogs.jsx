import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

function MyBlogs() {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await api.get("/user/blogs", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        setBlogs(data.blogs);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const deleteBlog = async (id) => {
    if (!window.confirm("Delete this blog?")) return;

    try {
      const token = localStorage.getItem("token");

      await api.delete(`/blog/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchBlogs();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-4xl font-bold">
          My Blogs
        </h1>

        <button
          onClick={() => navigate("/user-dashboard/create-blog")}
          className="bg-indigo-600 text-white px-5 py-3 rounded-lg"
        >
          + Create Blog
        </button>

      </div>

      <div className="bg-white rounded-xl shadow">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-4 text-left">Title</th>

              <th className="text-left">Category</th>

              <th>Status</th>

              <th>Views</th>

              <th>Likes</th>

              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            {blogs.map((blog) => (

              <tr
                key={blog._id}
                className="border-b"
              >

                <td className="p-4">
                  {blog.title}
                </td>

                <td>{blog.category}</td>

                <td>{blog.status}</td>

                <td>{blog.views}</td>

                <td>{blog.likes}</td>

                <td>

                 <button
  onClick={() =>
    navigate(`/user-dashboard/edit-blog/${blog._id}`)
  }
  className="text-blue-600 mr-4"
>
  Edit
</button>

                  <button
                    onClick={() => deleteBlog(blog._id)}
                    className="text-red-600"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default MyBlogs;