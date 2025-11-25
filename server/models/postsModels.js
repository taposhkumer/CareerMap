import mongoose from "mongoose";

// Define Post Schema
const postSchema = new mongoose.Schema({
  careerSlug: {
    type: String,
    required: true, // links the post to a specific career
  },
  userName: {
    type: String,
    default: "Anonymous", // if user doesn't provide a name
  },
  description: {
    type: String,
    required: true, // the actual post content
  },
  createdAt: {
    type: Date,
    default: Date.now, // timestamp of post creation
  },
});

// Export model
export default mongoose.model("Post", postSchema);
