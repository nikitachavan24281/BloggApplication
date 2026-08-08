import Blog from "../models/Blog.js";
import Comment from "../models/Comment.js";

export const getUserDashboard = async (req, res) => {
  try {
    const userId = req.user._id;

    const totalBlogs = await Blog.countDocuments({
      author: userId,
    });

    const publishedBlogs = await Blog.countDocuments({
      author: userId,
      status: "Published",
    });

  

    const totalComments = await Comment.countDocuments({
      user: userId,
    });
    const totalViews = await Blog.aggregate([
      {
        $match: {
          author: userId,
        },
      },
      {
        $group: {
          _id: null,
          totalViews: {
            $sum: "$views",
          },
        },
      },
    ]);

    const recentBlogs = await Blog.find({
      author: userId,
    })
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      stats: {
       blogs: totalBlogs,
       published: publishedBlogs,       
       comments: totalComments,
        views:
          totalViews.length > 0
            ? totalViews[0].totalViews
            : 0,
      },
      recentBlogs,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getMyBlogs = async (req, res) => {
  try {

    const blogs = await Blog.find({
      author: req.user._id,
    }).sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      blogs,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const getMyComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      user: req.user._id,
    })
      .populate("blog", "title")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      comments,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};