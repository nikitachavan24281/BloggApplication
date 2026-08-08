import { blogs } from "../../assets/assets";
import { useState ,useEffect } from "react";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";


function UserBlogs() {

    const [search, setSearch] = useState("");
const [category, setCategory] = useState("All");
const [deleteId, setDeleteId] = useState(null);
const [blogList, setBlogList] = useState(blogs);
const navigate = useNavigate();


const fetchBlogs = async () => {
  try {
    const token = localStorage.getItem("token");

const { data } = await api.get("/blog/all", {
  headers:{
    Authorization: `Bearer ${token}`,
  },
});
console.log(data);
console.log("Blogs:", data.blogs);
    // Convert database blogs to match your dummy blog structure
    const dbBlogs = data.blogs.map((blog) => ({
      id: blog._id,
      image: blog.thumbnail,
      title: blog.title,
      category: blog.category,
      author: blog.author?.name,
      date: new Date(blog.createdAt).toLocaleDateString(),
      isDatabase: true,
    }));

    // Database blogs + Dummy blogs
    setBlogList([...dbBlogs, ...blogs]);

  } catch (error) {
    console.log(error);
  }
};

useEffect(() => {
  fetchBlogs();
}, []);



    const handleDelete = async () => {
  try {
    const token = localStorage.getItem("token");

    const { data } = await api.delete(`/blog/${deleteId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    alert(data.message);

    // Refresh the list
    fetchBlogs();

    // Close popup
    setDeleteId(null);

  } catch (error) {
    console.log(error);

    alert(
      error.response?.data?.message ||
      "Failed to delete blog"
    );
  }
};

console.log(blogList);

  return (
    <div className="p-8">

      <h1 className="text-4xl font-bold mb-8">
        All Blogs
      </h1>


        <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">

  <input
    type="text"
    placeholder="Search blogs..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="border rounded-lg p-3 w-full md:w-80 outline-none"
  />

  <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    className="border rounded-lg p-3 w-full md:w-56 outline-none"
  >
    <option>All</option>
    <option>Technology</option>
    <option>AI</option>
    <option>Startup</option>
    <option>Finance</option>
    <option>Lifestyle</option>
  </select>

</div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="text-left p-4">Image</th>
              <th className="text-left p-4">Title</th>
              <th className="text-left p-4">Category</th>
              <th className="text-left p-4">Author</th>
              <th className="text-left p-4">Date</th>
              <th className="text-center p-4">Actions</th>

            </tr>

          </thead>

          <tbody>

            {blogList
            .filter((blog) => {
    const matchesCategory =
      category === "All" || blog.category === category;

    const matchesSearch =
      blog.title.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  }) 
     .map((blog) => (

              <tr
                key={blog.id}
                className="border-b hover:bg-gray-50"
              >

                <td className="p-4">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-20 h-14 object-cover rounded"
                  />
                </td>

                <td className="p-4 font-medium">
                  {blog.title}
                </td>

                <td className="p-4">
                  {blog.category}
                </td>

                <td className="p-4">
                  {blog.author}
                </td>

                <td className="p-4">
                  {blog.date}
                </td>

                <td className="p-4">

                 <div className="flex justify-center gap-3">

                        <button
                            onClick={() => navigate(`/blog/${blog.id}`)}
                            className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white transition"
                          >
                            View
                            <FaEye size={18} />
                        </button>

                   <button
                        onClick={() => navigate(`/dashboard/edit-blog/${blog.id}`)}
                        className="p-2 rounded-lg bg-green-100 text-green-600 hover:bg-green-600 hover:text-white transition"
                        title="Edit"
                        >Edit
                        <FaEdit size={18} />
                    </button>

                            <button
            onClick={() => setDeleteId(blog.id)}
            className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-600 hover:text-white transition"
            title="Delete"
            > Delete
            <FaTrash size={18} />
            </button>

                    </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {deleteId && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

    <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4">

      <h2 className="text-2xl font-bold mb-4">
        Delete Blog
      </h2>

      <p className="text-gray-600 mb-8">
        Are you sure you want to delete this blog?
      </p>

      <div className="flex justify-end gap-4">

        <button
          onClick={() => setDeleteId(null)}
          className="px-6 py-2 rounded-lg border"
        >
          Cancel
        </button>

              <button
            onClick={handleDelete}
            className="px-6 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
          >
            Delete
          </button>

      </div>

    </div>

  </div>
)}

    </div>
  );
}

export default UserBlogs;