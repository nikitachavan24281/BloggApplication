import { useState } from "react";
import { assets, blogCategories } from "../assets/assets";
import { useRef} from "react";
import { useNavigate } from "react-router-dom";
import BlogCard from "../components/BlogCard";
import { blogs } from "../assets/assets";



function Home() {
    const [menu, setMenu] =useState("All");
    const [search, setSearch] = useState("");
    const [email, setEmail] = useState("");
const [message, setMessage] = useState("");
const [searchInput, setSearchInput] = useState("");
const [searchQuery, setSearchQuery] = useState("");
const blogsRef = useRef(null);

const navigate = useNavigate();


const handleSubscribe = () => {
  if (email.trim() === "") {
    setMessage("❌ Please enter your email.");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    setMessage("❌ Please enter a valid email address.");
    return;
  }

  setMessage("✅ Thank you for subscribing!");

  setEmail("");

  setTimeout(() => {
    setMessage("");
  }, 3000);
};

  return (
    <div>
      {/* Hero Section */}

<section className="bg-slate-50 py-20">
  

  <div className="max-w-7xl mx-auto px-6 text-center">

    <span className="bg-indigo-100 text-indigo-600 px-4 py-2 rounded-full font-medium text-l">
      🚀 AI Powered Blogging Platform
    </span>

    <h1 className="text-xl md:text-5xl font-extrabold text-slate-900 mt-8 leading-tight">
      Write Smarter with <br />
      Artificial Intelligence
    </h1>

    <p className="text-xl text-slate-600 max-w-3xl mx-auto mt-6">
      Generate, rewrite, summarize and publish professional blogs
      using the power of Google Gemini AI.
    </p>

    <div className="flex justify-center gap-5 mt-10">

      <button
  onClick={() =>
    blogsRef.current?.scrollIntoView({
      behavior: "smooth",
    })
  }
  className="bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition"
>
  Explore Blogs
</button>

      <button
      onClick={() => navigate("/create-blog")}
      className="border border-slate-300 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-slate-100 transition"
      >
      Create Blog
      </button>

    </div>

  </div>
  
</section>

      {/* Search Section */}
<section className="py-16 bg-gray-100">

  <div className="max-w-4xl mx-auto px-6">

    <h2 className="text-3xl font-bold text-center mb-8">
      Search Blogs
    </h2>

    <div className="flex">

      <input
  type="text"
  placeholder="Search AI, React, JavaScript..."
  value={searchInput}
  onChange={(e) => setSearchInput(e.target.value)}
  className="flex-1 px-5 py-4 rounded-l-xl border text-lg outline-none"
/>

     <button
  onClick={() => setSearchQuery(searchInput)}
  className="bg-blue-600 text-white px-10 rounded-r-xl hover:bg-blue-700 text-xl"
>
  Search
</button>

    </div>

  </div>

</section>

{/* Categories */}

{/* Categories Section */}

<section className="py-16 bg-white">
  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-4xl font-bold text-center text-slate-900">
      Explore Categories
    </h2>

    <p className="text-center text-slate-600 mt-3 mb-10">
      Discover blogs from your favorite topics.
    </p>

    <div className="flex flex-wrap justify-center gap-5">
      {blogCategories.map((item) => (
         <button
         key={item}
         onClick={() => setMenu(item)}
        className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
        menu === item
        ? "bg-blue-600 text-white"
        : "bg-gray-100 text-gray-700 hover:bg-blue-100 hover:text-blue-600"
         }`}>
        {item}
         </button>
      ))}
    </div>

  </div>
</section>

{/* Featured Blogs */}

<section ref={blogsRef} className="py-20 bg-slate-50">

  <div className="max-w-7xl mx-auto px-6">

    {/* Blog Cards */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

  { blogs
      .filter((blog) => {
    const matchesCategory =
      menu === "All" || blog.category === menu;

    const matchesSearch =
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  })
  
    .map((blog) => (
    <BlogCard
    key={blog.id}
    blog={blog}
  />
    ))}

</div>

  </div>

</section>


{/* Newsletter Section */}

<section className="py-24 bg-slate-100">

  <div className="max-w-3xl mx-auto text-center px-6">

    <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
      Stay Updated
    </h2>

    <p className="text-slate-600 mt-4 text-lg">
      Subscribe to our newsletter and never miss the latest AI,
      Technology, Startup, and Programming articles.
    </p>

    <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">

     <input
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="flex-1 px-5 py-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-500"
/>
{message && (
  <p className="mt-5 text-center font-medium text-lg">
    {message}
  </p>
)}

      <button
  onClick={handleSubscribe}
  className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-indigo-700 transition"
>
  Subscribe
</button>

    </div>

  </div>

</section>

    </div>
  );
}

export default Home;