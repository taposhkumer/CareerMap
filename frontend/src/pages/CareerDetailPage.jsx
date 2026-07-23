import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Chatbot from "../components/Chatbot.jsx";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config/api";

// Static career data
const careerInfo = {
  "software-developer": {
    title: "Software Developer",
    intro: "Software Developers build desktop, mobile & web applications. They work with algorithms, databases, and system design.",
    skills: ["C / C++ / Java / Python", "Data Structures & Algorithms", "Object Oriented Programming", "SQL & Databases", "Version Control (Git)"],
    tools: ["VS Code", "Git", "GitHub", "Postman", "MySQL / MongoDB"],
    roadmap: ["Learn a Language", "Master DSA", "Build Projects", "Learn Databases", "System Design Basics"],
    jobs: ["Software Engineer", "Backend Developer", "SDE-1", "System Analyst"],
    salary: "$50k – $150k / year",
    image: "/assets/software-engineer.webp",
  },
  "frontend-developer": {
    title: "Frontend Developer",
    intro: "Frontend Developers create the visual elements of a website. They focus on user experience, responsiveness, and design implementation.",
    skills: ["HTML5 & CSS3", "JavaScript (ES6+)", "React / Vue / Angular", "Responsive Design", "State Management (Redux/Context)"],
    tools: ["React DevTools", "Figma", "Tailwind CSS", "NPM / Vite", "Chrome Lighthouse"],
    roadmap: ["HTML/CSS Mastery", "JavaScript Deep Dive", "Pick a Framework (React)", "Version Control", "Build Portfolio"],
    jobs: ["UI Developer", "React Developer", "Web Integrator", "Frontend Engineer"],
    salary: "$45k – $130k / year",
    image: "/assets/frontend.webp",
  },
  "backend-developer": {
    title: "Backend Developer",
    intro: "Backend Developers manage server-side logic, database interactions, and API integrations to ensure the frontend functions correctly.",
    skills: ["Node.js / Python / Go", "API Design (REST/GraphQL)", "Database Modeling", "Server Security", "Caching (Redis)"],
    tools: ["Docker", "Insomnia/Postman", "PostgreSQL", "Nginx", "AWS/Heroku"],
    roadmap: ["Pick a Server Language", "Learn Relational Databases", "Build REST APIs", "Authentication/JWT", "Deploy to Cloud"],
    jobs: ["Backend Engineer", "API Developer", "Server Administrator", "Database Architect"],
    salary: "$55k – $155k / year",
    image: "/assets/backend.webp",
  },
  "full-stack-developer": {
    title: "Full Stack Developer",
    intro: "Full Stack Developers handle both the frontend and backend. They are versatile and can build entire applications from scratch.",
    skills: ["MERN/MEAN Stack", "HTTP/HTTPS Protocols", "Deployment Pipelines", "UI/UX Principles", "Middleware Logic"],
    tools: ["GitHub Actions", "Docker", "VS Code", "MongoDB Compass", "Cloudflare"],
    roadmap: ["Master Frontend", "Master Backend", "Learn Database Management", "Learn DevOps Basics", "End-to-End Project"],
    jobs: ["Full Stack Engineer", "Technical Lead", "Software Architect", "Startup Developer"],
    salary: "$60k – $170k / year",
    image: "/assets/fullstack.webp",
  },
  "mobile-app-developer": {
    title: "Mobile App Developer",
    intro: "They specialize in creating applications for iOS and Android platforms using native or cross-platform technologies.",
    skills: ["Kotlin / Swift", "React Native / Flutter", "Mobile UI Design", "API Consumption", "App Store Guidelines"],
    tools: ["Android Studio", "Xcode", "Firebase", "TestFlight", "Emulator/Simulator"],
    roadmap: ["Learn Native (Swift/Kotlin) or Cross-platform", "Master Mobile UI", "Offline Storage", "Publish to Play/App Store"],
    jobs: ["iOS Developer", "Android Developer", "Mobile Engineer", "React Native Specialist"],
    salary: "$50k – $145k / year",
    image: "/assets/mobile.webp",
  },
  "data-scientist": {
    title: "Data Scientist",
    intro: "Data Scientists analyze complex data to help organizations make informed decisions using statistics and machine learning.",
    skills: ["Python (Pandas/NumPy)", "Statistics & Probability", "Machine Learning", "Data Visualization", "Big Data (Hadoop/Spark)"],
    tools: ["Jupyter Notebook", "Tableau", "SQL", "Scikit-Learn", "Matplotlib"],
    roadmap: ["Math & Statistics", "Python for Data Science", "Data Cleaning", "ML Models", "Deployment (Flask/Streamlit)"],
    jobs: ["Data Analyst", "Research Scientist", "Machine Learning Engineer", "Business Intelligence Lead"],
    salary: "$70k – $180k / year",
    image: "/assets/data-science.webp",
  },
  "ai-engineer": {
    title: "AI and ML Engineer",
    intro: "AI/ML Engineers design and implement AI models and algorithms that enable machines to learn and perform tasks.",
    skills: ["Deep Learning (PyTorch/TensorFlow)", "Neural Networks", "NLP", "Computer Vision", "Math (Linear Algebra/Calculus)"],
    tools: ["Google Colab", "Keras", "HuggingFace", "Weights & Biases", "CUDA"],
    roadmap: ["Python Mastery", "Advanced Math", "Classical ML", "Neural Network Design", "Model Optimization"],
    jobs: ["AI Researcher", "Computer Vision Engineer", "NLP Scientist", "MLOps Engineer"],
    salary: "$80k – $200k / year",
    image: "/assets/ai-ml.webp",
  },
  "devops-engineer": {
    title: "DevOps Engineer",
    intro: "DevOps Engineers bridge the gap between development and operations by automating deployment and infrastructure.",
    skills: ["CI/CD Pipelines", "Containerization (Docker)", "Kubernetes", "Linux Administration", "Cloud (AWS/Azure)"],
    tools: ["Jenkins", "Terraform", "Ansible", "Prometheus", "Grafana"],
    roadmap: ["Linux Fundamentals", "Networking", "Infrastructure as Code", "Container Orchestration", "Monitoring & Logging"],
    jobs: ["Site Reliability Engineer (SRE)", "Infrastructure Engineer", "Cloud Architect", "Automation Specialist"],
    salary: "$75k – $175k / year",
    image: "/assets/devops.webp",
  },
  "cloud-engineer": {
    title: "Cloud Engineer",
    intro: "Cloud Engineers manage an organization's cloud-based systems and processes, ensuring scalability and reliability.",
    skills: ["Cloud Providers (AWS/Azure/GCP)", "Serverless Computing", "Network Security", "Storage Management", "Disaster Recovery"],
    tools: ["AWS Console", "Azure Portal", "Terraform", "CloudFormation", "Kubernetes"],
    roadmap: ["Get Cloud Certified (AWS/Azure)", "Learn Virtualization", "Master Networking", "Security Compliance", "Cost Optimization"],
    jobs: ["Cloud Architect", "Cloud Security Specialist", "Solutions Architect", "Platform Engineer"],
    salary: "$70k – $165k / year",
    image: "/assets/cloud.webp",
  },
  "cybersecurity-analyst": {
    title: "Cybersecurity Analyst",
    intro: "They protect an organization's networks and data from cyberattacks and unauthorized access.",
    skills: ["Ethical Hacking", "Network Protocols", "Encryption", "Incident Response", "Firewall Management"],
    tools: ["Wireshark", "Metasploit", "Kali Linux", "Burp Suite", "Nmap"],
    roadmap: ["Network Basics", "Security Fundamentals", "Get Certified (Security+)", "Penetration Testing", "Audit & Compliance"],
    jobs: ["Pentester", "Security Engineer", "Forensic Analyst", "SOC Analyst"],
    salary: "$65k – $160k / year",
    image: "/assets/security.webp",
  },
  "database-administrator": {
    title: "Database Administrator",
    intro: "DBAs ensure that databases run efficiently, stay secure, and provide high availability for data.",
    skills: ["Advanced SQL", "Performance Tuning", "Backup & Recovery", "NoSQL Management", "Data Security"],
    tools: ["Oracle DB", "SQL Server Management Studio", "pgAdmin", "MongoDB Atlas", "Redis"],
    roadmap: ["Master SQL", "Understand DBMS Internal Architecture", "Backup Strategies", "Scaling Databases", "Optimization"],
    jobs: ["Database Manager", "Data Engineer", "Systems Administrator", "Warehouse Architect"],
    salary: "$60k – $140k / year",
    image: "/assets/database.webp",
  },
  "ui-designer": {
    title: "UI and UX Designer",
    intro: "UI/UX Designers focus on the user's journey and the aesthetic look of the application to maximize usability.",
    skills: ["Wireframing", "Prototyping", "User Research", "Visual Design", "Interaction Design"],
    tools: ["Figma", "Adobe XD", "Sketch", "InVision", "Miro"],
    roadmap: ["Design Principles", "Learn Figma Mastery", "User Research Methods", "Portfolio Building", "Collaboration with Devs"],
    jobs: ["Product Designer", "Visual Designer", "User Researcher", "Interaction Designer"],
    salary: "$50k – $140k / year",
    image: "/assets/uiux.webp",
  },
  "game-developer": {
    title: "Game Developer",
    intro: "Game Developers use engines to build interactive games for consoles, PC, and mobile.",
    skills: ["C# / C++", "Physics Engines", "3D Modeling Basics", "Game Logic", "Memory Management"],
    tools: ["Unity", "Unreal Engine", "Blender", "DirectX / OpenGL", "Maya"],
    roadmap: ["Pick an Engine (Unity/Unreal)", "Learn Scripting", "Master Game Physics", "Build 2D/3D Prototypes", "Optimize Performance"],
    jobs: ["Game Engine Engineer", "Gameplay Programmer", "Level Designer", "Graphics Programmer"],
    salary: "$45k – $135k / year",
    image: "/assets/game-dev.webp",
  },
  "embedded-systems-engineer": {
    title: "Embedded Systems Engineer",
    intro: "They work on hardware-software integration, developing firmware for medical devices, automotive, and IoT.",
    skills: ["Embedded C / Rust", "Microcontrollers", "RTOS", "Circuit Design", "PCB Layout"],
    tools: ["Arduino", "Raspberry Pi", "STM32", "Oscilloscopes", "Keil uVision"],
    roadmap: ["Learn C Programming", "Electronics Fundamentals", "Microcontroller Projects", "RTOS Concepts", "Low-level Optimization"],
    jobs: ["Firmware Engineer", "IoT Developer", "Hardware Engineer", "System Programmer"],
    salary: "$65k – $155k / year",
    image: "/assets/embedded.webp",
  },
  "network-engineer": {
    title: "Network Engineer",
    intro: "Network Engineers design and maintain the digital communication networks within and between organizations.",
    skills: ["TCP/IP", "Switching & Routing", "VPNs", "Firewall Config", "Network Monitoring"],
    tools: ["Cisco IOS", "Wireshark", "Packet Tracer", "SolarWinds", "Nagios"],
    roadmap: ["Network Fundamentals", "CompTIA Network+", "CCNA Certification", "Advanced Routing", "SD-WAN Implementation"],
    jobs: ["Network Analyst", "Systems Engineer", "Security Administrator", "NOC Technician"],
    salary: "$55k – $135k / year",
    image: "/assets/network.webp",
  },
  "test-engineer": {
    title: "QA/Test Engineer",
    intro: "QA Engineers ensure software quality through manual testing and automated scripts.",
    skills: ["Manual Testing", "Selenium / Cypress", "Unit Testing", "Defect Tracking", "Performance Testing"],
    tools: ["Jira", "Selenium", "Jest", "Appium", "JMeter"],
    roadmap: ["Testing Fundamentals", "Automation Basics", "Scripting (JavaScript/Python)", "API Testing", "CI/CD Integration"],
    jobs: ["Automation Engineer", "Manual Tester", "SDET", "Performance Analyst"],
    salary: "$45k – $125k / year",
    image: "/assets/qa.webp",
  },
  "big-data-engineer": {
    title: "Big Data Engineer",
    intro: "They build and maintain systems that analyze and process massive volumes of data.",
    skills: ["Hadoop / Spark", "Scala / Java", "Kafka", "NoSQL (Cassandra)", "Data Warehousing"],
    tools: ["Apache Spark", "Airflow", "Hive", "Snowflake", "Databricks"],
    roadmap: ["Data Engineering Basics", "Master SQL", "Learn Distributed Computing", "ETL Pipeline Design", "Cloud Data Tools"],
    jobs: ["Data Architect", "Pipeline Engineer", "ETL Developer", "Business Intelligence Architect"],
    salary: "$80k – $190k / year",
    image: "/assets/big-data.webp",
  },
  "blockchain-developer": {
    title: "Blockchain Developer",
    intro: "They build decentralized applications and smart contracts using blockchain technology.",
    skills: ["Solidity", "Cryptography", "Smart Contracts", "Web3.js / Ethers.js", "Consensus Algorithms"],
    tools: ["Hardhat", "Remix IDE", "MetaMask", "Ganache", "Truffle"],
    roadmap: ["Programming Basics", "Understand Blockchain Architecture", "Learn Solidity", "dApp Development", "Smart Contract Auditing"],
    jobs: ["Smart Contract Developer", "Blockchain Consultant", "Web3 Engineer", "Protocol Architect"],
    salary: "$90k – $210k / year",
    image: "/assets/blockchain.webp",
  },
};

export default function CareerDetail() {
  const { id } = useParams();
  const career = careerInfo[id];
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  // Chatbot popup state
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    if (career) fetchPosts();
  }, [career]);

  const fetchPosts = async () => {
    try {
      const slug = id.trim();
      const res = await axios.get(`${API_BASE_URL}/api/posts/${slug}`);
      setPosts(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Error fetching posts:", err);
      setPosts([]);
    }
  };

  const handlePost = async () => {
    if (!description) return;
    setLoading(true);
    try {
      const slug = id.trim();
      const res = await axios.post(
        `${API_BASE_URL}/api/posts/${slug}`,
        { description },
        { withCredentials: true }
      );
      setPosts([res.data, ...posts]);
      setDescription("");
    } catch (err) {
      console.error("Failed to post:", err);
      alert("Failed to post.");
    } finally {
      setLoading(false);
    }
  };

  if (!career) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-10 bg-gray-900">
        <h2 className="text-4xl font-bold text-red-500 mb-4">Career Not Found</h2>
        {/* ADDED: Back to Careers List Button */}
        <div className="mb-6">
          <button
            onClick={() => navigate("/career-page", { state: { activeTab: "careers" } })}
            className="flex items-center text-blue-600 hover:text-blue-800 font-semibold transition-colors duration-200"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Careers List
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 min-h-screen py-10 px-4 md:px-8">
      <div className="max-w-4xl mx-auto bg-black rounded-3xl shadow-2xl p-8 md:p-12 shadow-blue-500/50">
        {/* ADDED: Back to Careers List Button */}
        <div className="mb-6">
          <button
            onClick={() => navigate("/career-page", { state: { activeTab: "careers" } })}
            className="flex items-center text-blue-600 hover:text-blue-800 font-semibold transition-colors duration-200"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Careers List
          </button>
        </div>

        <h1 className="text-5xl font-bold text-blue-500 mb-4">{career.title}</h1>
        <p className="text-gray-300 text-lg md:text-xl">{career.intro}</p>

        <Section title="Required Skills" list={career.skills} />
        <Section title="Tools & Technologies" list={career.tools} />
        <Section title="Roadmap to Become One" list={career.roadmap} ordered />
        <Section title="Possible Job Roles" list={career.jobs} />

        <div className="mt-8 p-6 bg-blue-900/50 border-l-4 border-blue-500 rounded-lg shadow-inner">
          <h2 className="text-2xl font-bold text-blue-300 mb-2">Salary Expectation</h2>
          <p className="text-gray-200">{career.salary}</p>
        </div>

        <div className="mt-10">
          <h2 className="text-3xl font-bold mb-4 text-white">Share Your Post</h2>
          <textarea
            className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg p-4 mb-4 focus:outline-none focus:ring focus:ring-blue-500 focus:border-blue-500"
            rows="4"
            placeholder="Write something..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>

          <button
            onClick={handlePost}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
          >
            {loading ? "Posting..." : "Post"}
          </button>
        </div>

        <div className="mt-6 space-y-4">
          {Array.isArray(posts) && posts.length > 0 ? (
            posts.map((post) => (
              <div
                key={post._id}
                className="flex items-start gap-4 p-4 bg-gray-800 rounded-lg shadow-sm hover:bg-gray-700 transition"
              >
                {career.image && (
                  <img
                    src={career.image}
                    alt={career.title}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                )}
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                      {post.userName[0].toUpperCase()}
                    </div>
                    <span className="font-semibold text-white">{post.userName}</span>
                  </div>
                  <p className="mt-1 text-gray-300">{post.description}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No posts yet.</p>
          )}
        </div>
      </div>

      {/* Floating Chat Button */}
<button
  onClick={() => setShowChat(!showChat)}
  className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition text-xl z-40"
>
  💬
</button>

{/* Chatbot Popup */}
{showChat && (
  <div className="fixed bottom-24 right-6 w-80 md:w-96 h-[500px] bg-gray-900 shadow-2xl rounded-xl border border-blue-500 overflow-hidden z-50 flex flex-col">
    
    {/* 1. Integrated Header: Always matches the width of the container */}
    <div className="w-full bg-gray-800 border-b border-blue-500 p-3 flex justify-between items-center">
      <span className="text-white font-bold text-sm flex items-center gap-2">
        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
        Career Assistant
      </span>
      
      <button
        onClick={() => setShowChat(false)}
        className="bg-red-600 hover:bg-red-700 text-white w-6 h-6 rounded-md flex items-center justify-center text-xs transition-colors"
      >
        ✖
      </button>
    </div>

          {/* Chatbot fills entire box */}
          <div className="w-full h-full">
            <Chatbot />
          </div>
        </div>
      )}
    </div>
  );
}

// Section Component
function Section({ title, list, ordered }) {
  return (
    <div className="mt-10">
      <h2 className="text-3xl font-bold text-white mb-4">{title}</h2>

      {ordered ? (
        <ol className="list-decimal ml-6 text-gray-300 space-y-2 marker:text-blue-500">
          {list.map((item, i) => (
            <li
              key={i}
              className="bg-gray-800 px-4 py-2 rounded-lg shadow-sm hover:bg-gray-700 transition"
            >
              {item}
            </li>
          ))}
        </ol>
      ) : (
        <ul className="list-disc ml-6 text-gray-300 space-y-2 marker:text-blue-500">
          {list.map((item, i) => (
            <li
              key={i}
              className="bg-gray-800 px-4 py-2 rounded-lg shadow-sm hover:bg-gray-700 transition"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}