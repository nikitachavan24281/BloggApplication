import { useEffect, useState } from "react";
import api from "../../api/axios";

function Blogs() {
  const [blogs, setBlogs] = useState([]);

  const fetchBlogs = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await api.get("/blog/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBlogs(data.blogs);

    } catch (error) {
      console.log(error);
      alert("Failed to fetch blogs");
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">

      <h1 className="text-4xl font-bold mb-8">
        All Blogs
      </h1>

      <div className="overflow-x-auto bg-white rounded-xl shadow">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr className="text-left">

              <th className="p-4">Image</th>
              <th className="p-4">Title</th>
              <th className="p-4">Category</th>
              <th className="p-4">Author</th>
              <th className="p-4">Status</th>
              <th className="p-4">Date</th>

            </tr>

          </thead>

          <tbody>

            {blogs.map((blog) => (

              <tr key={blog._id} className="border-t">

                <td className="p-4">
                  <img
                    src={blog.thumbnail}
                    alt=""
                    className="w-16 h-16 object-cover rounded"
                  />
                </td>

                <td className="p-4">
                  {blog.title}
                </td>

                <td className="p-4">
                  {blog.category}
                </td>

                <td className="p-4">
                  {blog.author?.name}
                </td>

                <td className="p-4">
                  {blog.status}
                </td>

                <td className="p-4">
                  {new Date(blog.createdAt).toLocaleDateString()}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Blogs;