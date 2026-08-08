import { useState } from "react";
import RichTextEditor from "../components/RichTextEditor";
import { assets } from "../assets/assets";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";


function CreateBlog() {

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Technology");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [status, setStatus] = useState("Draft");
  const [aiLoading, setAiLoading] = useState(false);
const navigate = useNavigate();


const generateWithAI = async () => {
  if (!title || !category) {
    alert("Please enter blog title and category first.");
    return;
  }

  try {
    setAiLoading(true);

    const { data } = await api.post("/ai/generate-blog", {
      title,
      category,
      prompt,
    });

    console.log("AI Response:", data.content);
    if (data.success) {
      setContent(data.content);
    }

  } catch (error) {
    console.log(error);
    alert("Failed to generate blog.");
  } finally {
    setAiLoading(false);
  }
};




  const handlePublish = async () => {
  try {
    const formData = new FormData();

    formData.append("title", title);
    formData.append("category", category);
    formData.append("content", content);
    formData.append("status", status);

    if (image) {
      formData.append("thumbnail", image);
    }

    const token = localStorage.getItem("token");

    const { data } = await api.post(
      "/blog/create",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert(data.message);

   const user = JSON.parse(localStorage.getItem("user"));

if (user?.role === "admin") {
  navigate("/dashboard/blogs");
} else {
  navigate("/user-dashboard/blogs");
}

  } catch (error) {
    console.log(error);

    alert(
      error.response?.data?.message ||
      "Failed to publish blog"
    );
  }
};

  return (
    <div className="max-w-5xl mx-auto py-16 px-6">
         <img src={assets.gradientBackground} alt="" className="absolute -top-50 -z-1 opacity-80"/>
      <h1 className="text-5xl font-bold mb-10">
        Create New Blog
      </h1>
       <p className="text-gray-500 mt-2">
    Write and publish a new article.
  </p>

      {/* Title */}

      <div className="mb-6">
        <label className="block font-semibold mb-2">
          Blog Title
        </label>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter blog title"
          className="w-full border rounded-lg p-3 outline-none"
        />
      </div>

      {/* Category */}

      <div className="mb-6">
        <label className="block font-semibold mb-2">
          Category
        </label>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border rounded-lg p-3"
        >
          <option>Technology</option>
          <option>AI</option>
          <option>Startup</option>
          <option>Finance</option>
          <option>Lifestyle</option>
        </select>
      </div>


      {/* Thumbnail Upload */}

<div className="mb-6">
  <label className="block font-semibold mb-3">
    Thumbnail Image
  </label>

  <input
    id="thumbnail"
    type="file"
    accept="image/*"
    onChange={(e) => setImage(e.target.files[0])}
    className="hidden"
  />

  <label
    htmlFor="thumbnail"
    className="inline-block cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-xl transition duration-300"
  >
    📁 Choose File
  </label>

  {image && (
    <p className="mt-3 text-green-600 font-medium">
      ✅ {image.name}
    </p>
  )}
</div>

        {/*status  */}
        <div className="mt-6">
  <label className="block mb-2 font-medium">
    Status
  </label>

  <select value={status} onChange={(e)=> setStatus(e.target.value)} className="w-full border rounded-lg p-3">
    <option>Draft</option>
    <option>Published</option>
  </select>
</div>


      {/* Content */}

      <div className="mb-6">
        <label className="block font-semibold mb-2">
          Blog Content
        </label>
        {/* AI Prompt */}

<div className="mb-6">
  <label className="block font-semibold mb-2">
    AI Prompt
  </label>

  <textarea
    value={prompt}
    onChange={(e) => setPrompt(e.target.value)}
    placeholder="Example: Write a blog about React Hooks with examples."
    className="w-full border rounded-lg p-4 outline-none h-32"
  />
</div>

        <RichTextEditor
  content={content}
  setContent={setContent}
/>
      </div>

      {/* Buttons */}

      <div className="flex gap-4">

      <button
          type="button"
          onClick={generateWithAI}
          disabled={aiLoading}
          className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
          >
          {aiLoading ? "Generating..." : "✨ Generate with AI"}
</button>

        <button onClick={handlePublish} className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition">
          Publish Blog
        </button>

      </div>

    </div>
  );
}

export default CreateBlog;