import { useState } from "react";
import { Link } from "react-router-dom"; // ✅ import Link

const Career = () => {
  const [selectedCareer, setSelectedCareer] = useState("");
  const [selectedFeature, setSelectedFeature] = useState("");
  const [activeTab, setActiveTab] = useState("home");

  const careerOptions = [
    "Software Developer",
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "Mobile App Developer",
    "Data Scientist",
    "AI/ML Engineer",
    "DevOps Engineer",
    "Cloud Engineer",
    "Cybersecurity Analyst",
    "Database Administrator",
    "UI/UX Designer",
    "Game Developer",
    "Embedded Systems Engineer",
    "Network Engineer",
    "QA/Test Engineer",
    "Big Data Engineer",
    "Blockchain Developer",
  ];

  const features = [
    "Job & Internship Listings",
    "Mock Interviews & Assessments",
    "Mentorship & Networking",
    "Resume Builder & Portfolio",
    "Analytics & Progress Tracking",
    "Knowledge Sharing",
    "Admin Panel",
    "Career Path Recommendation",
    "Video Tutorials",
    "Interview Scheduling",
    "Online Profile Integration",
  ];

  // Convert name to slug for URL (e.g., "Software Developer" → "software-developer")
  const convertToSlug = (name) => name.toLowerCase().replace(/\s+/g, "-");

  return (
    // 🌈 COLORFUL BACKGROUND
    <div className="min-h-screen flex flex-col items-center py-16 px-4 sm:px-6 lg:px-8 space-y-16 
        relative overflow-hidden 
        bg-gradient-to-br from-indigo-900 via-purple-900 to-gray-900 
        after:content-[''] after:absolute after:inset-0 
        after:bg-gradient-to-tr after:from-emerald-600 after:via-fuchsia-700 after:to-transparent 
        after:opacity-30 after:mix-blend-lighten after:animate-gradient-shift 
        text-white">

      {/* Tabs Navigation */}
      <div className="flex gap-4 sm:gap-6 border-b-4 border-green-300 pb-2 bg-gray-900/80 backdrop-blur-sm p-2 rounded-xl shadow-2xl shadow-indigo-500/50 relative z-10">
        {["home", "careers", "features", "about"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-base sm:text-lg font-extrabold px-3 sm:px-6 py-2 rounded-full transition-all duration-500 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-300
              ${activeTab === tab ? "bg-green-500 text-white shadow-xl shadow-green-300" : "text-gray-200 hover:bg-purple-600 hover:text-white bg-gray-700/50"}`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Home Tab */}
      {activeTab === "home" && (
        <div className="text-center px-6 py-12 bg-white rounded-3xl shadow-2xl max-w-4xl w-full animate-fadeIn border-t-4 border-blue-500 relative z-10">
          <h1 className="text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-sky-600 mb-6 tracking-tight">
            Welcome Future Developer! 🚀
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed border-t-2 border-b-2 border-blue-100 py-4">
            Discover the right tech career for you, learn skills, and connect with opportunities.
          </p>
        </div>
      )}

      {/* Careers Tab */}
      {activeTab === "careers" && (
        // 🛠️ CAREER LIST MODIFIED FOR COLUMNS 🛠️
        // Changed to grid and increased max-width
        <div className="flex flex-col gap-3 w-full max-w-3xl p-6 bg-white rounded-2xl shadow-2xl shadow-green-500/30 border border-gray-100 relative z-10">
          
          <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-4">
            Explore Career Paths
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3"> {/* New Grid Layout */}
            {careerOptions.map((option) => (
              <Link
                key={option}
                to={`/career/${convertToSlug(option)}`}
                onClick={() => setSelectedCareer(option)}
              >
                <div
                  className={`cursor-pointer rounded-full px-8 py-4 text-lg font-bold text-gray-700 text-center
                  hover:bg-green-500 hover:text-white transform hover:scale-[1.02] transition-all duration-300 ease-out shadow-md hover:shadow-xl border-2 border-transparent
                  ${selectedCareer === option ? "bg-green-600 text-white shadow-2xl scale-[1.03] border-green-800" : "bg-gray-50 border-gray-200"}`}
                >
                  {option}
                </div>
              </Link>
            ))}
          </div>

          {selectedCareer && (
            <div className="mt-8 text-2xl font-extrabold text-green-700 text-center p-4 bg-green-50 rounded-lg border-l-4 border-green-500 shadow-inner animate-pulse">
              ✅ You chose: <span className="text-green-900">{selectedCareer}</span>
            </div>
          )}
        </div>
      )}

      {/* Features Tab */}
      {activeTab === "features" && (
        <div className="max-w-6xl w-full px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-8 text-center border-b-4 border-blue-400 pb-3">
            🎯 Explore Platform Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-8">
            {features.map((feature) => (
              <Link
                key={feature}
                to={`/feature/${convertToSlug(feature)}`}
                onClick={() => setSelectedFeature(feature)}
              >
                <div
                  className={`bg-white p-6 h-full flex items-center justify-center rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 ease-in-out text-center font-bold text-gray-700 cursor-pointer border-2 border-gray-100 hover:border-green-500 transform hover:-translate-y-1
                    ${selectedFeature === feature ? "bg-green-500 text-white border-green-700 shadow-green-400/50" : ""}`}
                >
                  {feature}
                </div>
              </Link>
            ))}
          </div>

          {selectedFeature && (
            <div className="mt-8 text-2xl font-extrabold text-green-700 text-center p-4 bg-green-50 rounded-lg border-l-4 border-green-500 shadow-inner animate-pulse">
              🌟 You selected: <span className="text-green-900">{selectedFeature}</span>
            </div>
          )}
        </div>
      )}

      {/* About Tab */}
      {activeTab === "about" && (
        <div className="max-w-4xl text-center px-8 py-10 bg-white rounded-3xl shadow-2xl shadow-blue-500/30 border-t-8 border-green-500 animate-slideInDown relative z-10">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-8">
            💡 About <span className="text-green-600">Us</span>
          </h2>
          <p className="text-xl text-gray-700 mb-6 border-l-4 border-blue-300 pl-4 italic">
            Career Dashboard is designed to help students, graduates, and professionals
            explore various career paths in the tech industry.
          </p>
          <p className="text-xl text-gray-700 mb-6">
            We provide resources like career roadmaps, job listings, mock interviews, 
            and mentorship opportunities to empower you in your tech journey.
          </p>
          <p className="text-xl text-gray-700 p-4 bg-blue-50 rounded-xl border border-blue-200">
            Our mission is simple: <span className="font-black text-2xl text-green-700">bridge the gap between learning and career success.</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default Career;