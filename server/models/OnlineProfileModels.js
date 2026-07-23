import mongoose from "mongoose";

const UserProfileSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  github: {
    repos: Number,
    stars: Number,
    prs: Number,
    languages: [String]
  },
  leetcode: {
    easy: Number,
    medium: Number,
    hard: Number,
    totalSolved: Number
  },
  codeforces: {
    rating: Number,
    maxRating: Number,
    solvedProblems: Number,
    rank: String
  },
  technicalScore: Number,
  softSkillsScore: Number,
  profileCompleteness: Number,
  careerLevel: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model("UserProfile", UserProfileSchema);
