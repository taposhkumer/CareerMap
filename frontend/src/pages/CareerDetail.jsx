import { useParams, Link } from "react-router-dom";
import Chatbot from "../components/Chatbot.jsx"; // ✅ Import the chatbot

// Career database (You can add more)
const careerInfo = {
  "software-developer": {
    title: "Software Developer",
    intro:
      "Software Developers build desktop, mobile & web applications. They work with algorithms, databases, and system design.",
    skills: [
      "C / C++ / Java / Python",
      "Data Structures & Algorithms",
      "Object Oriented Programming",
      "SQL & Databases",
      "Version Control (Git / GitHub)",
      "System Design Basics"
    ],
    tools: ["VS Code", "Git", "GitHub", "Postman", "MySQL / MongoDB"],
    roadmap: [
      "Learn a Programming Language",
      "Master DSA",
      "Learn Git & GitHub",
      "Build Projects",
      "Learn Databases (SQL / NoSQL)",
      "System Design Fundamentals",
      "Apply for Internships / Jobs"
    ],
    jobs: [
      "Software Engineer",
      "Backend Developer",
      "Application Developer",
      "Junior SDE",
      "System Analyst"
    ],
    salary: "Average salary: $50k – $150k / year depending on experience",
  },

  "frontend-developer": {
    title: "Frontend Developer",
    intro:
      "Frontend Developers build beautiful and interactive UI for websites.",
    skills: ["HTML", "CSS", "JavaScript", "React / Vue / Next.js", "Tailwind / Bootstrap"],
    tools: ["VS Code", "Figma", "Chrome DevTools", "React DevTools"],
    roadmap: [
      "HTML & CSS",
      "JavaScript ES6+",
      "React + Tailwind",
      "REST APIs / JSON",
      "Authentication",
      "Deploy Project (Vercel / Netlify)"
    ],
    jobs: ["Frontend Developer", "React Developer", "UI Developer", "Web Engineer"],
    salary: "Average salary: $40k – $120k / year",
  },
};

export default function CareerDetail() {
  const { id } = useParams();
  const career = careerInfo[id];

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
        {/* Back link */}
        <Link
          to="/career-page"
          className="text-green-600 font-semibold hover:text-green-800 mb-6 inline-block"
        >
          ⬅ Back to Careers
        </Link>

        {/* Career Header */}
        <h1 className="text-5xl font-bold text-green-600 mb-4">{career.title}</h1>
        <p className="text-gray-700 text-lg md:text-xl">{career.intro}</p>

        {/* Sections */}
        <Section title="Required Skills" list={career.skills} />
        <Section title="Tools & Technologies" list={career.tools} />
        <Section title="Roadmap to Become One" list={career.roadmap} ordered />
        <Section title="Possible Job Roles" list={career.jobs} />

        {/* Salary Card */}
        <div className="mt-8 p-6 bg-green-50 border-l-4 border-green-600 rounded-lg shadow-inner">
          <h2 className="text-2xl font-bold text-green-700 mb-2">Salary Expectation</h2>
          <p className="text-gray-800">{career.salary}</p>
        </div>

        {/* Action Button */}
        <div className="mt-8 text-center">
          <a
            href="#"
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-semibold transition-transform transform hover:scale-105"
          >
            View Courses & Roadmap
          </a>
        </div>
      </div>

      {/* ✅ Add Chatbot component */}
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
