import { useEffect, useState } from "react";
import api from "../../api/axios";

function MyComments() {

  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetchComments();
  }, []);

  const fetchComments = async () => {
    try {

      const token = localStorage.getItem("token");

      const { data } = await api.get(
        "/user/comments",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {
        setComments(data.comments);
      }

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>

      <h1 className="text-4xl font-bold mb-6">
        My Comments
      </h1>

      <div className="bg-white rounded-xl shadow">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-4 text-left">
                Blog
              </th>

              <th className="text-left">
                Comment
              </th>

              <th>
                Status
              </th>

              <th>
                Date
              </th>

            </tr>

          </thead>

          <tbody>

            {comments.map((comment) => (

              <tr
                key={comment._id}
                className="border-b"
              >

                <td className="p-4">
                  {comment.blog?.title}
                </td>

                <td>
                  {comment.message}
                </td>

                <td>

                  {comment.isApproved ? (

                    <span className="text-green-600">
                      Approved
                    </span>

                  ) : (

                    <span className="text-yellow-600">
                      Pending
                    </span>

                  )}

                </td>

                <td>
                  {new Date(
                    comment.createdAt
                  ).toLocaleDateString()}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default MyComments;