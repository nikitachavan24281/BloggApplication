import { useParams,useNavigate } from "react-router-dom";
import { useState, useEffect} from "react";
import { blogCategories } from "../assets/assets";
import api from "../api/axios";
import RichTextEditor from "../components/RichTextEditor";
import { assets } from "../assets/assets";

function EditBlog() {
 const { id } = useParams();
const navigate = useNavigate();

const [title, setTitle] = useState("");
const [category, setCategory] = useState("Technology");
const [content, setContent] = useState("");
const [image, setImage] = useState(null);
const [preview, setPreview] = useState("");
const [status, setStatus] = useState("Draft");
const [prompt, setPrompt] = useState("");


const fetchBlog = async () => {
  try {
    const token = localStorage.getItem("token");

    const { data } = await api.get(`/blog/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const blog = data.blog;

    setTitle(blog.title);
    setCategory(blog.category);
    setContent(blog.content);
    setStatus(blog.status);
    setPreview(blog.thumbnail);

  } catch (error) {
    console.log(error);
  }
};

useEffect(() => {
  fetchBlog();
}, []);


  const updateBlog = async (e) => {
  e.preventDefault();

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

    const { data } = await api.put(
      `/blog/${id}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert(data.message);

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
      "Failed to update blog"
    );
  }
};

  return (
    <div className="max-w-5xl mx-auto py-10">

      <h1 className="text-4xl font-bold mb-8">
        Edit Blog
      </h1>

      <form
        onSubmit={updateBlog}
        className="bg-white shadow-lg rounded-xl p-8 space-y-6"
      >

        <div>
          <label className="block font-semibold mb-2">
            Blog Title
          </label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded-lg p-3 outline-none"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">
            Category
          </label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            {blogCategories.map((item) => (
              <option key={item}>
                {item}
              </option>
            ))}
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
    className="hidden"
    onChange={(e) => {
      setImage(e.target.files[0]);
      setPreview(URL.createObjectURL(e.target.files[0]));
    }}
  />

  <label
    htmlFor="thumbnail"
    className="inline-block cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl"
  >
    📁 Choose New Image
  </label>

  {preview && (
    <div className="mt-4">
      <img
        src={preview}
        alt="Thumbnail"
        className="w-56 rounded-xl border"
      />
    </div>
  )}
</div>


        <div>
          <label className="block font-semibold mb-2">
            Description
          </label>

          <RichTextEditor
  content={content}
  setContent={setContent}
/>
        </div>


        {preview && (
  <div>
    <label className="block font-semibold mb-2">
      Current Thumbnail
    </label>

    <img
      src={preview}
      alt="Thumbnail"
      className="w-48 rounded-lg"
    />
  </div>
)}


       <button
  type="submit"
  className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition"
>
  Update Blog
</button>

      </form>

    </div>
  );
}

export default EditBlog;