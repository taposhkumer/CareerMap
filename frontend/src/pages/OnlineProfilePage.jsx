import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaGithub, FaCode, FaStar, FaLaptopCode } from "react-icons/fa";
import { useSearchParams, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config/api";

const CareerProfilePage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [githubUsername, setGithubUsername] = useState("");
  const [leetcodeUsername, setLeetcodeUsername] = useState("");
  const [cfHandle, setCfHandle] = useState("");

  const [profile, setProfile] = useState({});
  const [aiSuggestions, setAISuggestions] = useState("");
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [loadingAI, setLoadingAI] = useState(false);
  const [error, setError] = useState("");

  const fetchProfile = async () => {
    setLoadingProfile(true);
    setError("");
    try {
      const res = await axios.get(
        `${API_BASE_URL}/api/online-profile/getProfile`,
        { withCredentials: true }
      );
      const data = res.data || {};
      setProfile(data);
      setGithubUsername(data.githubUsername || "");
      setLeetcodeUsername(data.leetcodeUsername || "");
      setCfHandle(data.cfHandle || "");
    } catch (err) {
      setError(err.response?.data?.message || "Error fetching profile");
      setProfile({});
    } finally {
      setLoadingProfile(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await axios.post(
        `${API_BASE_URL}/api/online-profile/profile`,
        { githubUsername, leetcodeUsername, cfHandle },
        { withCredentials: true }
      );
      alert("Profile updated successfully!");
      fetchProfile(); // Refresh profile data
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile");
    }
  };

  const getAISuggestions = async () => {
    setAISuggestions("");
    setLoadingAI(true);

    const eventSource = new EventSource(
      `${API_BASE_URL}/api/online-profile/ai-suggestions`,
      { withCredentials: true }
    );

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.response) {
          setAISuggestions((prev) => prev + data.response);
        }
      } catch {
        setAISuggestions((prev) => prev + event.data);
      }
    };

    eventSource.addEventListener("end", () => {
      setLoadingAI(false);
      eventSource.close();
    });

    eventSource.onerror = (err) => {
      console.error("SSE error:", err);
      setLoadingAI(false);
      eventSource.close();
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        
        {/* ADDED: Back to Features Button */}
        <div className="mb-6">
          <button
            onClick={() => navigate("/career-page", { state: { activeTab: "features" } })}
            className="flex items-center text-blue-600 hover:text-blue-800 font-semibold transition-colors duration-200"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Features
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Profile Section */}
          <div className="flex-1 bg-white rounded-2xl shadow-xl p-6">
            <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <FaLaptopCode /> CareerMap - Developer Profile
            </h1>

            {/* Profile Form */}
            <form onSubmit={handleSubmit} className="space-y-5 mb-6">
              {[ 
                { label: "GitHub Username", value: githubUsername, setter: setGithubUsername, placeholder: "Enter GitHub username" },
                { label: "LeetCode Username", value: leetcodeUsername, setter: setLeetcodeUsername, placeholder: "Enter LeetCode username" },
                { label: "Codeforces Handle", value: cfHandle, setter: setCfHandle, placeholder: "Enter Codeforces handle" },
              ].map((field, idx) => (
                <div key={idx}>
                  <label className="block mb-2 font-medium text-gray-700">{field.label}</label>
                  <input
                    type="text"
                    value={field.value}
                    onChange={(e) => field.setter(e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full border-2 border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 shadow-sm transition duration-200"
                  />
                </div>
              ))}
              <button
                type="submit"
                className="bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-semibold py-2 px-5 rounded-xl shadow-md transition transform hover:scale-105"
              >
                Save / Update Profile
              </button>
            </form>

            {error && <p className="text-red-500 mt-2">{error}</p>}

            {/* Display Profile */}
            {loadingProfile ? (
              <p className="mt-4 text-gray-500">Loading profile...</p>
            ) : (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold mb-2">Your Profile Summary</h2>
                <div className="bg-gray-50 p-5 rounded-2xl divide-y divide-gray-200 space-y-4 shadow-sm">
                  {profile.github && (
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-blue-600 font-semibold">
                        <FaGithub /> GitHub
                      </div>
                      <p className="text-sm text-gray-600">Repos: {profile.github.repos ?? "N/A"} | Stars: {profile.github.stars ?? "N/A"} | PRs: {profile.github.prs ?? "N/A"}</p>
                    </div>
                  )}
                  {profile.leetcode && (
                    <div className="flex flex-col gap-1 pt-2">
                      <div className="flex items-center gap-2 text-purple-600 font-semibold">
                        <FaStar /> LeetCode
                      </div>
                      <p className="text-sm text-gray-600">
                        Solved: {profile.leetcode.totalSolved ?? 0} (E: {profile.leetcode.easy}, M: {profile.leetcode.medium}, H: {profile.leetcode.hard})
                      </p>
                    </div>
                  )}
                  {profile.codeforces && (
                    <div className="flex flex-col gap-1 pt-2">
                      <div className="flex items-center gap-2 text-red-600 font-semibold">
                        <FaCode /> Codeforces
                      </div>
                      <p className="text-sm text-gray-600">Rating: {profile.codeforces.rating ?? 0} ({profile.codeforces.rank ?? "N/A"})</p>
                    </div>
                  )}
                  <div className="pt-2 grid grid-cols-2 gap-2 text-sm">
                    <p className="font-bold">Score: <span className="text-indigo-600">{profile.technicalScore ?? 0}</span></p>
                    <p className="font-bold">Completeness: <span className="text-indigo-600">{profile.profileCompleteness ?? 0}%</span></p>
                  </div>
                </div>

                <button
                  onClick={getAISuggestions}
                  disabled={loadingAI}
                  className="mt-4 w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-3 px-5 rounded-xl shadow-md transition transform hover:scale-[1.02] disabled:opacity-50"
                >
                  {loadingAI ? "Analyzing Profile..." : "Get AI Career Suggestions"}
                </button>
              </div>
            )}
          </div>

          {/* AI Suggestions Section */}
          {(loadingAI || aiSuggestions) && (
            <div className="flex-1 bg-white border border-yellow-200 rounded-2xl p-6 shadow-xl overflow-auto max-h-[85vh]">
              <h2 className="text-xl font-semibold mb-3 border-b pb-2">✨ AI Personalized Insights</h2>
              {loadingAI && !aiSuggestions && <p className="text-gray-600 mb-2 animate-pulse">Consulting our AI career coach...</p>}
              <div className="whitespace-pre-wrap font-sans text-gray-800 leading-relaxed">
                {aiSuggestions}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CareerProfilePage;