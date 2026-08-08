import { useState, useEffect } from "react";
import { FaTrash, FaCheck } from "react-icons/fa";
import { comments_data, assets } from "../assets/assets";
import moment from "moment";
import api from "../api/axios";

function ManageComments() {
  const [comments, setComments] = useState([]);
  const [search, setSearch] = useState("");
  const [deleteComment, setDeleteComment] = useState(null);
 

  const fetchComments = async () => {
  try {
    const token = localStorage.getItem("token");

    const { data } = await api.get("/comment/all", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const dbComments = data.comments.map((comment) => ({
      _id: comment._id,
      name: comment.name,
      content: comment.content,
      createdAt: comment.createdAt,
      blog: comment.blog,
      isApproved: comment.isApproved,
      isDatabase: true,
    }));

    // Database comments first, then dummy comments
  const dummyComments = comments_data.map((comment) => ({
  ...comment,
  isDatabase: false,
}));

setComments([...dbComments, ...dummyComments]);

  } catch (error) {
    console.log(error);
  }
};

useEffect(() => {
  fetchComments();
}, []);


const handleDelete = async () => {
  // Dummy comment
if (!deleteComment.isDatabase) {

  setComments((prev) =>
    prev.filter(
      (comment) => comment._id !== deleteComment._id
    )
  );

  setDeleteComment(null);
  return;
}

  // Database comment
  try {
    const token = localStorage.getItem("token");

    await api.delete(`/comment/${deleteComment._id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    fetchComments();
    setDeleteComment(null);

  } catch (error) {
    console.log(error);
  }
};

  return (
    <>
      <h1 className="text-4xl font-bold mb-8">
        Manage Comments
      </h1>

      {/* Search */}

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search comments..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-80 border rounded-lg p-3 outline-none"
        />
      </div>

      {/* Table */}

      <div className="bg-white rounded-xl shadow-md overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>
              <th className="text-left p-4">Name</th>
              <th className="text-left p-4">Comment</th>
              <th className="text-left p-4">Date</th>
              <th className="text-center p-4">Status</th>
              <th className="text-center p-4">Actions</th>
            </tr>

          </thead>

          <tbody>

            {comments
              .filter((item) =>
                (item.content || "")
                  .toLowerCase()
                  .includes(search.toLowerCase())
              )
              .map((item) => (

                <tr
                  key={item._id || item.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4">
                    <div className="flex items-center gap-3">
                        <img
                        src={assets.user_icon}
                        alt={item.name}
                        className="w-10 h-10 rounded-full object-cover"
                        />
                         <div>
                            <p className="font-semibold">{item.name}</p>
                           
                         </div>
                    </div>
                  </td>

                  <td className="p-4">
                    {item.content}
                  </td>

                  <td className="p-4">
                    {item.createdAt
  ? moment(item.createdAt).format("DD MMM YYYY")
  : item.date}
                  </td>

                  <td className="text-center">

                    <span
  className={`px-3 py-1 rounded-full text-sm ${
    item.isApproved
      ? "bg-green-100 text-green-700"
      : "bg-yellow-100 text-yellow-700"
  }`}
>
  {item.isApproved ? "Approved" : "Pending"}
</span>

                  </td>

                  <td>

                    <div className="flex justify-center gap-3">

                     <button
  onClick={async () => {
    // Ignore dummy comments
    console.log("Approve clicked", item);
    if (!item.isDatabase) return;

    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/comment/approve/${item._id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      
      fetchComments();

    } catch (error) {
      console.log(error);
    }
  }}
  className="p-2 rounded-lg bg-green-100 text-green-600 hover:bg-green-600 hover:text-white transition"
>
  <FaCheck />
</button>

                  <button
                    onClick={() => setDeleteComment(item)}
                    className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-600 hover:text-white transition"
                  >
                    <FaTrash />
                  </button>

                    </div>

                  </td>

                </tr>

              ))}

          </tbody>

        </table>

      </div>

      {deleteComment && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

    <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4">

      <h2 className="text-2xl font-bold mb-4">
        Delete Comment
      </h2>

      <p className="text-gray-600 mb-8">
        Are you sure you want to delete this comment?
      </p>

      <div className="flex justify-end gap-4">

        <button
          onClick={() => setDeleteComment(null)}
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
    </>
  );
}

export default ManageComments;