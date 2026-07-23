import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Chatbot from "../components/Chatbot.jsx";
import axios from "axios";
import { API_BASE_URL } from "../config/api";

// Static career info (title, intro, skills, etc.)
const careerInfo = {
  "software-developer": {
    title: "Software Developer",
    intro: "Software Developers build desktop, mobile & web applications. They work with algorithms, databases, and system design.",
    skills: ["C / C++ / Java / Python", "Data Structures & Algorithms", "Object Oriented Programming", "SQL & Databases", "Version Control (Git / GitHub)", "System Design Basics"],
    tools: ["VS Code", "Git", "GitHub", "Postman", "MySQL / MongoDB"],
    roadmap: ["Learn a Programming Language", "Master DSA", "Learn Git & GitHub", "Build Projects", "Learn Databases (SQL / NoSQL)", "System Design Fundamentals", "Apply for Internships / Jobs"],
    jobs: ["Software Engineer", "Backend Developer", "Application Developer", "Junior SDE", "System Analyst"],
    salary: "Average salary: $50k – $150k / year depending on experience",
  },
  // ... other careers
};

export default function CareerDetail() {
  const { id } = useParams();
  const career = careerInfo[id];

  const [posts, setPosts] = useState([]);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch posts from backend
  const fetchPosts = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/posts/${id}`, { withCredentials: true });
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [id]);

  // Handle creating a new post
  const handleCreatePost = async () => {
    if (!description.trim()) return;
    setLoading(true);
    try {
      const res = await axios.post(
        `${API_BASE_URL}/api/posts/${id}`,
        { description },
        { withCredentials: true } // send cookie for authentication
      );
      setPosts([res.data, ...posts]); // add new post on top
      setDescription(""); // clear input
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  if (!career) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-10 bg-red-50">
        <h2 className="text-4xl font-bold text-red-600 mb-4">Career Not Found</h2>
        <Link
          to="/career-page"
          className="text-white bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg transition"
        >
          ⬅ Back to Careers
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4 md:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg p-8 md:p-12">
        <Link
          to="/career-page"
          className="text-green-600 font-semibold hover:text-green-800 mb-6 inline-block"
        >
          ⬅ Back to Careers
        </Link>

        <h1 className="text-5xl font-bold text-green-600 mb-4">{career.title}</h1>
        <p className="text-gray-700 text-lg md:text-xl">{career.intro}</p>

        <Section title="Required Skills" list={career.skills} />
        <Section title="Tools & Technologies" list={career.tools} />
        <Section title="Roadmap to Become One" list={career.roadmap} ordered />
        <Section title="Possible Job Roles" list={career.jobs} />

        <div className="mt-8 p-6 bg-green-50 border-l-4 border-green-600 rounded-lg shadow-inner">
          <h2 className="text-2xl font-bold text-green-700 mb-2">Salary Expectation</h2>
          <p className="text-gray-800">{career.salary}</p>
        </div>

        <div className="mt-8 text-center">
          <a
            href="#"
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-semibold transition-transform transform hover:scale-105"
          >
            View Courses & Roadmap
          </a>
        </div>

        {/* ✅ User Post Section */}
        <div className="mt-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Community Posts</h2>
          <textarea
            className="w-full border rounded-lg p-4 mb-4"
            placeholder="Share something..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
          <button
            onClick={handleCreatePost}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold mb-6"
            disabled={loading}
          >
            {loading ? "Posting..." : "Post"}
          </button>

          {/* Display posts */}
          <div className="space-y-4">
            {posts.length === 0 ? (
              <p className="text-gray-500">No posts yet.</p>
            ) : (
              posts.map((post) => (
                <div key={post._id} className="p-4 border rounded-lg shadow-sm hover:shadow-md transition">
                  <p className="font-semibold">{post.userName}</p>
                  <p className="text-gray-700">{post.description}</p>
                  <p className="text-gray-400 text-sm">{new Date(post.createdAt).toLocaleString()}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <Chatbot />
    </div>
  );
}

function Section({ title, list, ordered }) {
  return (
    <div className="mt-10">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">{title}</h2>
      {ordered ? (
        <ol className="list-decimal ml-6 text-gray-700 space-y-2">
          {list.map((item, i) => (
            <li key={i} className="bg-gray-100 px-4 py-2 rounded-lg shadow-sm hover:bg-gray-200 transition">
              {item}
            </li>
          ))}
        </ol>
      ) : (
        <ul className="list-disc ml-6 text-gray-700 space-y-2">
          {list.map((item, i) => (
            <li key={i} className="bg-gray-100 px-4 py-2 rounded-lg shadow-sm hover:bg-gray-200 transition">
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
