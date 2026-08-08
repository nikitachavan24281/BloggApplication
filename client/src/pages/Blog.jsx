import React from "react";
import { useEffect, useState } from "react";
import api from "../api/axios";
import { blogs, blogCategories } from "../assets/assets";
import BlogCard from "../components/BlogCard";

function Blog() {

    const [allBlogs, setAllBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);

    const blogsPerPage = 6;

    const fetchBlogs = async () => {
  try {
    const { data } = await api.get("/blog/all");

    const dbBlogs = data.blogs.map((blog) => ({
      ...blog,
      isDatabase: true,
    }));

    const dummyBlogs = blogs.map((blog) => ({
      ...blog,
      isDatabase: false,
    }));

    setAllBlogs([...dbBlogs, ...dummyBlogs]);

  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchBlogs();
}, []);

useEffect(() => {
  setCurrentPage(1);
}, [search, category]);

 if (loading) {
    return (
      <h1 className="text-center text-3xl mt-20">
        Loading...
      </h1>
    );
  }


  const filteredBlogs = allBlogs.filter((blog) => {
  const matchesSearch =
    blog.title.toLowerCase().includes(search.toLowerCase()) ||
    (blog.excerpt || blog.description || "")
      .toLowerCase()
      .includes(search.toLowerCase());

  const matchesCategory =
    category === "All" ||
    blog.category === category;

  return matchesSearch && matchesCategory;
});

const indexOfLastBlog = currentPage * blogsPerPage;
const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;

const currentBlogs = filteredBlogs.slice(
  indexOfFirstBlog,
  indexOfLastBlog
);

const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);

    return(
          <div className="max-w-7xl mx-auto px-6 py-16">

      <h1 className="text-4xl font-bold text-center mb-10">
        All Blogs
      </h1>

      <div className="flex justify-center mb-10">
            <input
                type="text"
                placeholder="Search blogs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full md:w-96 border rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
     </div>


     <div className="flex flex-wrap justify-center gap-3 mb-10">

            {blogCategories.map((item) => (

                <button
                key={item}
                onClick={() => setCategory(item)}
                className={`px-5 py-2 rounded-full transition ${
                    category === item
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 hover:bg-blue-100"
                }`}
                >
                {item}
                </button>

                ))}

    </div>


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

 {currentBlogs.map((blog) => (
  <BlogCard
    key={blog._id || blog.id}
    blog={blog}
  />
))}

      </div>


      <div className="flex justify-center items-center gap-2 mt-10">

  <button
    onClick={() => setCurrentPage((prev) => prev - 1)}
    disabled={currentPage === 1}
    className={`px-4 py-2 rounded-lg ${
      currentPage === 1
        ? "bg-gray-300 cursor-not-allowed"
        : "bg-blue-600 text-white"
    }`}
  >
    Previous
  </button>

  {[...Array(totalPages)].map((_, index) => (
    <button
      key={index}
      onClick={() => setCurrentPage(index + 1)}
      className={`w-10 h-10 rounded-lg ${
        currentPage === index + 1
          ? "bg-blue-600 text-white"
          : "bg-gray-200"
      }`}
    >
      {index + 1}
    </button>
  ))}

  <button
    onClick={() => setCurrentPage((prev) => prev + 1)}
    disabled={currentPage === totalPages || totalPages === 0}
    className={`px-4 py-2 rounded-lg ${
      currentPage === totalPages || totalPages === 0
        ? "bg-gray-300 cursor-not-allowed"
        : "bg-blue-600 text-white"
    }`}
  >
    Next
  </button>

</div>

    </div>
    
  );
    
}
export default Blog;