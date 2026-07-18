import Post from "../models/postsModels.js";

// ✅ Fetch all posts for a specific career
export const getPostsByCareer = async (req, res) => {
  try {
    const posts = await Post.find({ careerSlug: req.params.slug }).sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch posts", error: error.message });
  }
};

// ✅ Create a new post for a specific career
export const createPost = async (req, res) => {
  try {
    const { description } = req.body;

    if (!description) {
      return res.status(400).json({ message: "Description is required" });
    }

    // userName comes from middleware (req.user.name)
    const newPost = await Post.create({
      careerSlug: req.params.slug,
      userName: req.user?.name || "Anonymous",
      description,
    });

    res.status(201).json(newPost);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create post", error: error.message });
  }
};
