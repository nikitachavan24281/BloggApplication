import React from "react";
import { Navigate, useNavigate } from 'react-router-dom';
import moment from "moment";

function BlogCard({ blog }) {
  const navigate = useNavigate();

  return (
    <div onClick={() => navigate(`/blog/${blog._id || blog.id}`)} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">
        
      {/* Blog Image */}
      <img
        src={blog.thumbnail || blog.image}
        alt={blog.title}
        className="w-full h-52 object-cover"
      />

      {/* Blog Content */}
      <div className="p-5">

        {/* Category */}
        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
          {blog.category}
        </span>

        {/* Blog Title */}
        <h2 className="text-2xl font-bold mt-4">
          {blog.title}
        </h2>

        {/* Description */}
        <p className="text-gray-600 mt-3">
          {blog.excerpt || blog.description}
        </p>
        

        {/* Author & Date */}
        <div className="flex justify-between items-center mt-6">

          <span className="font-medium">
             {blog.author?.name || blog.author}
          </span>

          <span className="text-gray-500">
             {blog.createdAt
              ? moment(blog.createdAt).format("DD MMM YYYY")
              : blog.date}
          </span>

        </div>

        {/* Button */}
        <button className="mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
          Read More
        </button>

      </div>

    </div>
  );
}

export default BlogCard;