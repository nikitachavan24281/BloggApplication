import Blog from "../models/Blog.js";
import Comment from "../models/commentModel.js";

export const getDashboardStats = async (req, res) => {
  try {
    const totalBlogs = await Blog.countDocuments();
    const totalComments = await Comment.countDocuments();

    const blogs = await Blog.find();

    let totalViews = 0;
    let totalLikes = 0;

    blogs.forEach((blog) => {
      totalViews += blog.views || 0;
      totalLikes += blog.likes || 0;
    });

    //recent blog
    const recentBlogs = await Blog.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("title category status createdAt");

    res.status(200).json({
      success: true,
      stats: {
        blogs: totalBlogs,
        comments: totalComments,
        views: totalViews,
        likes: totalLikes,
      },
      recentBlogs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};