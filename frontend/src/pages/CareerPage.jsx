import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom"; // Added useLocation

const Recommendation = () => {
  const navigate = useNavigate();

  return (
    <div className="text-center p-8 bg-gray-900/70 rounded-2xl text-white shadow-2xl">
      <button
        onClick={() => navigate("/career/recommendation")}
        className="px-6 py-3 bg-gradient-to-r from-green-500 to-cyan-500 text-gray-900 font-bold rounded-full shadow-lg hover:shadow-cyan-400/50 transition duration-300 transform hover:scale-105"
      >
        Go to Recommendation
      </button>
    </div>
  );
};

const Career = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Initialize useLocation

  // 1. INITIALIZE: Check for passed state from the Detail page
  // If location.state.activeTab exists, use it; otherwise, default to "home"
  const [activeTab, setActiveTab] = useState(location.state?.activeTab || "home");
  const [careerSubTab, setCareerSubTab] = useState("explore");
  const [featureSubTab, setFeatureSubTab] = useState("job");
  const [selectedCareer, setSelectedCareer] = useState("");

  useEffect(() => {
    if (location.state?.activeTab) {
      setActiveTab(location.state.activeTab);
    }
  }, [location.state]);

  const careerOptions = [
    "Software Developer",
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "Mobile App Developer",
    "Data Scientist",
    "AI Engineer",
    "DevOps Engineer",
    "Cloud Engineer",
    "Cybersecurity Analyst",
    "Database Administrator",
    "UI Designer",
    "Game Developer",
    "Embedded Systems Engineer",
    "Network Engineer",
    "Test Engineer",
    "Big Data Engineer",
    "Blockchain Developer",
  ];

  const features = [
    { name: "Job & Internship Listings", key: "job", path: "/feature/job-and-internship-listings", icon: "💼" },
    { name: "Resume Builder & Portfolio", key: "resume", path: "/feature/resume", icon: "📄" },
    { name: "Online Profile Integration", key: "profile", path: "/feature/profile", icon: "🌐" },
  ];

  const careerSubTabs = [
    { name: "Career Path Recommendation", key: "recommendation" },
    { name: "Explore Career Path", key: "explore" },
  ];

  const convertToSlug = (name) =>
    name.toLowerCase().replace(/&/g, "and").replace(/\s+/g, "-");

  const getCareerIcon = (career) => {
    switch (career.split(" ")[0]) {
      case "Software":
        return "💻";
      case "Frontend":
        return "🎨";
      case "Backend":
        return "⚙️";
      case "Full":
        return "🚀";
      case "Mobile":
        return "📱";
      case "Data":
        return "📊";
      case "AI":
        return "🧠";
      case "DevOps":
        return "☁️";
      case "Cloud":
        return "🌐";
      case "Cybersecurity":
        return "🔒";
      case "Database":
        return "💾";
      case "UI":
        return "✨";
      case "Game":
        return "🎮";
      default:
        return "💡";
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-16 px-4 sm:px-6 lg:px-8 space-y-16 relative overflow-hidden bg-gray-950 text-white font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(52,211,153,0.16),transparent_25%)] pointer-events-none" />
      <div className="absolute top-20 left-10 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute bottom-16 right-16 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="relative z-10 flex flex-wrap justify-center gap-3 bg-white/10 backdrop-blur-md p-3 rounded-3xl shadow-2xl shadow-slate-950/40 border border-white/10">
        {['home', 'careers', 'features', 'about'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`whitespace-nowrap rounded-full px-5 py-2 text-base font-semibold transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-cyan-400/20 ${
              activeTab === tab
                ? 'bg-gradient-to-r from-cyan-400 to-green-500 text-slate-950 shadow-xl shadow-cyan-500/30'
                : 'bg-slate-900/70 text-slate-300 hover:bg-slate-900 hover:text-white'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'home' && (
        <section className="relative z-10 w-full max-w-5xl rounded-[2rem] border border-white/10 bg-slate-900/90 p-10 shadow-2xl shadow-slate-950/50 backdrop-blur-xl">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] items-center">
            <div className="space-y-7">
              <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                Career growth for CSE students
              </span>
              <h1 className="text-5xl font-black leading-tight tracking-[-0.05em] text-white sm:text-6xl">
                Professional career guidance, built for future developers.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                Discover career paths, skill-up with practical learning plans, and connect your profile to job-ready opportunities in software, AI, cloud, and beyond.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <button
                  onClick={() => setActiveTab('careers')}
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-green-400 to-cyan-400 px-8 py-3 text-base font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:-translate-y-0.5"
                >
                  Explore careers
                </button>
                <button
                  onClick={() => setActiveTab('features')}
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-8 py-3 text-base font-semibold text-white transition hover:bg-white/10"
                >
                  View features
                </button>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-slate-950/90 p-6 shadow-2xl shadow-slate-950/40">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-900/90 p-5">
                  <p className="text-3xl font-bold text-white">12+</p>
                  <p className="mt-2 text-sm text-slate-400">Career tracks</p>
                </div>
                <div className="rounded-3xl bg-slate-900/90 p-5">
                  <p className="text-3xl font-bold text-white">100%</p>
                  <p className="mt-2 text-sm text-slate-400">Student-focused design</p>
                </div>
                <div className="rounded-3xl bg-slate-900/90 p-5">
                  <p className="text-3xl font-bold text-white">AI</p>
                  <p className="mt-2 text-sm text-slate-400">Personalized guidance</p>
                </div>
                <div className="rounded-3xl bg-slate-900/90 p-5">
                  <p className="text-3xl font-bold text-white">Fast</p>
                  <p className="mt-2 text-sm text-slate-400">Career decisions in minutes</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'careers' && (
        <section className="relative z-10 w-full max-w-6xl space-y-8">
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-4xl font-extrabold tracking-tight text-white">Explore career pathways</h2>
                <p className="mt-3 max-w-2xl text-base text-slate-300">
                  Select a role to see details, job prospects, and the skills you need to succeed.
                </p>
              </div>
              <div className="inline-flex gap-3 flex-wrap">
                {careerSubTabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setCareerSubTab(tab.key)}
                    className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                      careerSubTab === tab.key
                        ? 'bg-gradient-to-r from-cyan-400 to-green-400 text-slate-950 shadow-lg shadow-cyan-500/20'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {tab.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {careerSubTab === 'explore' ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {careerOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => {
                    setSelectedCareer(option);
                    navigate(`/career/${convertToSlug(option)}`);
                  }}
                  className={`group rounded-[1.75rem] border border-white/10 bg-slate-900/90 p-6 text-left transition duration-300 shadow-lg shadow-slate-950/30 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-slate-800 ${
                    selectedCareer === option ? 'ring-2 ring-cyan-400/50 bg-gradient-to-br from-cyan-500/20 to-green-500/10' : ''
                  }`}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-3xl">{getCareerIcon(option)}</span>
                    <p className="text-lg font-semibold text-white">{option}</p>
                  </div>
                  <p className="text-sm leading-6 text-slate-400">
                    {option} roles typically require the right combination of technical knowledge, communication skills, and real-world experience.
                  </p>
                </button>
              ))}
            </div>
          ) : (
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-10 text-center shadow-2xl shadow-slate-950/30">
              <h3 className="text-3xl font-bold text-white">Career Path Recommendation</h3>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300">
                Get personalized career recommendations based on your interests and background.
              </p>
              <Recommendation />
            </div>
          )}

          {selectedCareer && (
            <div className="rounded-[2rem] border border-cyan-500/20 bg-slate-900/90 p-6 shadow-inner shadow-cyan-500/10">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Selected career</p>
              <h3 className="mt-3 text-2xl font-extrabold text-white">{selectedCareer}</h3>
              <p className="mt-2 text-slate-300">
                You can now explore this role in more depth and see how to prepare with the right skills and projects.
              </p>
            </div>
          )}
        </section>
      )}

      {activeTab === 'features' && (
        <section className="relative z-10 w-full max-w-6xl space-y-8">
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
            <h2 className="text-4xl font-extrabold text-white">Professional tools for every step</h2>
            <p className="mt-3 max-w-3xl text-slate-300">
              Use features that help you land jobs, polish your resume, and present a complete online profile.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {features.map((feature) => (
              <button
                key={feature.key}
                onClick={() => {
                  setFeatureSubTab(feature.key);
                  navigate(feature.path);
                }}
                className={`group rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 text-left transition duration-300 shadow-lg shadow-slate-950/30 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-slate-800 ${
                  featureSubTab === feature.key ? 'bg-gradient-to-br from-cyan-500/20 to-violet-500/10 ring-2 ring-cyan-400/30' : ''
                }`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-3xl">{feature.icon}</span>
                  <h3 className="text-2xl font-semibold text-white">{feature.name}</h3>
                </div>
                <p className="text-sm leading-7 text-slate-300">
                  {feature.key === 'job' && 'Browse curated job and internship listings with relevant role filters and matching guidance.'}
                  {feature.key === 'resume' && 'Build a polished resume and portfolio that highlights both your skills and practical projects.'}
                  {feature.key === 'profile' && 'Create a connected online profile for recruiters with your portfolio, GitHub, and skills overview.'}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'about' && (
        <section className="relative z-10 w-full max-w-4xl rounded-[2rem] border border-white/10 bg-slate-900/80 p-10 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
          <h2 className="text-4xl font-extrabold text-white">About CareerMap</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            CareerMap helps students and early professionals understand the best tech pathways, level up their skillset, and prepare for interviews with confidence.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="rounded-[1.75rem] bg-slate-950/90 p-6 border border-white/10">
              <h3 className="text-xl font-semibold text-white">Focused guidance</h3>
              <p className="mt-3 text-slate-400">Career decisions backed by clear steps, role summaries, and practical roadmaps.</p>
            </div>
            <div className="rounded-[1.75rem] bg-slate-950/90 p-6 border border-white/10">
              <h3 className="text-xl font-semibold text-white">Job-ready tools</h3>
              <p className="mt-3 text-slate-400">Resume support, profile building, and curated opportunity tracking for real outcomes.</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Career;
