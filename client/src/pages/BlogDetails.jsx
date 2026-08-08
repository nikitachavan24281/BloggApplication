import { useParams } from "react-router-dom";
import { assets, blogs, comments_data } from "../assets/assets";
import { useEffect, useState } from "react";
import { FaEye } from "react-icons/fa";
import moment from "moment";
import api from "../api/axios";


function BlogDetails() {
  const { id } = useParams();

  // Database blog
  const [dbBlog, setDbBlog] = useState(null);

  // Dummy blog
  const dummyBlog = blogs.find((item) => item.id === Number(id));

  const [loading, setLoading] = useState(true);

  // UI States
  const [liked, setLiked] = useState(false);
  const [bookmark, setBookmark] = useState(false);

  // Comments
  const [comments, setComments] = useState([]);
  const [name, setName] = useState("");
  const [content, setContent] = useState("");

  const fetchBlog = async () => {
    try {
      console.log("Fetching:", id);
      const { data } = await api.get(`/blog/view/${id}`);

      if (data.success) {
        setDbBlog(data.blog);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };


const fetchComment = async () => {
  try {
    const { data } = await api.get(`/comment/${id}`);

    // Database comments first, then dummy comments
    setComments([...data.comments, ...comments_data]);

  } catch (error) {
    console.log(error);

    // If API fails, show dummy comments only
    setComments(comments_data);
  }
};

 useEffect(() => {
  const loadBlog = async () => {
    try {
      await api.put(`/blog/view/${id}`); // Increase views
      await fetchBlog();                 // Fetch updated blog
      fetchComment();
    } catch (error) {
      console.log(error);
    }
  };

  loadBlog();

}, [id]);

  const displayBlog = dbBlog || dummyBlog;

  if (loading && !displayBlog) {
    return (
      <div className="text-center mt-20 text-3xl font-bold">
        Loading...
      </div>
    );
  }

  if (!displayBlog) {
    return (
      <div className="text-center mt-20 text-3xl font-bold">
        Blog Not Found
      </div>
    );
  }

 const addComment = async (e) => {
  e.preventDefault();

  try {
    await api.post(`/comment/${id}`, {
      name,
      content,
    });

    setName("");
    setContent("");

    fetchComment();

  } catch (error) {
    console.log(error);
  }
};



  return (
    <div className="max-w-5xl mx-auto py-16 px-6 relative">

      <img
        src={assets.gradientBackground}
        alt=""
        className="absolute -top-40 -z-10 opacity-70"
      />

      {/* Category */}

      <span className="bg-indigo-100 text-indigo-600 px-4 py-2 rounded-full">
        {displayBlog.category}
      </span>

      {/* Title */}

      <h1 className="text-5xl font-bold mt-8 text-center">
        {displayBlog.title}
      </h1>

      {/* Author */}

      <div className="text-center mt-6">

        <p className="inline-block bg-blue-100 px-4 py-2 rounded-full border">

          Author :
          {" "}
          {displayBlog.author?.name || displayBlog.author}

        </p>

        <p className="text-blue-600 mt-3">

          Created :
          {" "}
          {displayBlog.createdAt
            ? moment(displayBlog.createdAt).format("DD MMM YYYY")
            : displayBlog.date}

        </p>

      </div>

      {/* Thumbnail */}

      <img
        src={displayBlog.thumbnail || displayBlog.image}
        alt={displayBlog.title}
        className="w-full rounded-xl mt-10"
      />

      {/* Description */}

      <p className="mt-8 text-lg text-gray-600">
        {displayBlog.excerpt || displayBlog.description}
      </p>

      {/* Content */}

      <div className="prose max-w-none mt-10">

        {dbBlog ? (
          <div
            dangerouslySetInnerHTML={{
              __html: displayBlog.content,
            }}
          />
        ) : (
          <p>{displayBlog.content}</p>
        )}

      </div>

        {/*views */}
        <div className="flex items-center gap-2 mt-7">
    <FaEye />
    <span>{displayBlog.views} Views</span>
</div>

      {/* Like + Bookmark */}

      <div className="flex gap-5 mt-10">

        <button
          onClick={async () => {
  if (!dbBlog) return;

  try {
    await api.put(`/blog/like/${dbBlog._id}`);

    fetchBlog();

    setLiked(true);

  } catch (error) {
    console.log(error);
  }
}}
          className={`px-6 py-3 rounded-lg ${
            liked
              ? "bg-red-500 text-white"
              : "bg-gray-200"
          }`}
        >
          ❤️ {displayBlog.likes || 0}
        </button>

        <button
          onClick={() => setBookmark(!bookmark)}
          className={`px-6 py-3 rounded-lg ${
            bookmark
              ? "bg-yellow-500 text-white"
              : "bg-gray-200"
          }`}
        >
          {bookmark ? "Bookmarked" : "Bookmark"}
        </button>

      </div>

      {/* Comments */}

      <div className="mt-16">

        <h2 className="text-2xl font-bold mb-5">
          Comments ({comments.length})
        </h2>

        {comments.map((item) => (
          <div
            key={item._id || item.id}
            className="border rounded-xl p-4 mb-4"
          >
            <p className="font-semibold">
              {item.name}
            </p>

            <p className="mt-2">
              {item.content}
            </p>

            <p className="text-sm text-gray-500 mt-2">
              {item.createdAt
  ? moment(item.createdAt).format("DD MMM YYYY, hh:mm A")
  : item.date}
            </p>
          </div>
        ))}

      </div>

      {/* Add Comment */}

      <div className="mt-12">

        <h2 className="text-2xl font-bold mb-4">
          Add Comment
        </h2>

        <form
          onSubmit={addComment}
          className="flex flex-col gap-4"
        >

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            className="border p-3 rounded-lg"
            required
          />

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Comment"
            rows="5"
            className="border p-3 rounded-lg"
            required
          />

          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
            Submit
          </button>

        </form>

      </div>

    </div>
  );
}

export default BlogDetails;