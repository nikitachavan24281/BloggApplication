import Blog from "../models/Blog.js";
import cloudinary from "../configs/cloudinary.js";
import streamifier from "streamifier";

export const createBlog = async (req, res) => {
  try {
    const { title, content, category, status } = req.body;

    // Check required fields
    if (!title || !content || !category) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    let imageUrl = "";

    // Upload image if provided
    console.log("req.file:", req.file);
console.log("req.body:", req.body);
    if (req.file) {
        console.log(cloudinary.config());
      const uploadResult = await new Promise((resolve, reject) => {
        console.log(cloudinary.config());
        cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: "AI_Blog",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );

        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });

      imageUrl = uploadResult.secure_url;
    }

    // Create slug
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    // Save blog
   const excerpt = content.replace(/<[^>]*>/g, "").substring(0, 150);

const blog = await Blog.create({
  title,
  slug,
  content,
  excerpt,
  category,
  thumbnail: imageUrl,
  status,
  author: req.user._id,
});
    res.status(201).json({
      success: true,
      message: "Blog Created Successfully",
      blog,
    });

  } catch (error) {
    console.error("create blog error:",error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Blogs
export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate("author", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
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

// Delete Blog
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

   if (blog.author.toString() !== req.user._id.toString()) {
  return res.status(403).json({
    success: false,
    message: "Not authorized",
  });
}

    await Blog.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Blog
export const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    res.status(200).json({
      success: true,
      blog,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const updateBlog = async (req, res) => {
  try {
    const { title, content, category, status } = req.body;

    const blog = await Blog.findById(req.params.id);

   if (blog.author.toString() !== req.user._id.toString()) {
  return res.status(403).json({
    success: false,
    message: "Not authorized",
  });
}
    let imageUrl = blog.thumbnail;

    // Upload new image if selected
    if (req.file) {
      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: "AI_Blog",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );

        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });

      imageUrl = uploadResult.secure_url;
    }

    const excerpt = content.replace(/<[^>]*>/g, "").substring(0, 150);

    blog.title = title;
    blog.slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    blog.content = content;
    blog.excerpt = excerpt;
    blog.category = category;
    blog.status = status;
    blog.thumbnail = imageUrl;

    await blog.save();

    res.status(200).json({
      success: true,
      message: "Blog Updated Successfully",
      blog,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSingleBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)
      .populate("author", "name email");

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    res.status(200).json({
      success: true,
      blog,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const increaseViews = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    blog.views += 1;

    await blog.save();

    res.json({
      success: true,
      views: blog.views,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const likeBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    blog.likes += 1;

    await blog.save();

    res.status(200).json({
      success: true,
      likes: blog.likes,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};