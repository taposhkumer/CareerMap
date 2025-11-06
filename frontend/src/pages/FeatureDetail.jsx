// FeatureDetail.jsx
import { useParams, Link } from "react-router-dom";
import Chatbot from "../components/Chatbot"; // Chatbot import

const featureContent = {
  "job-&-internship-listings": {
    title: "Job & Internship Listings",
    description: "Find the latest job openings and internship opportunities from top tech companies. Filter by role, location, and experience level.",
    details: [
      "Search for software, data, AI/ML, and other tech roles.",
      "Get notifications for new listings.",
      "Apply directly through the platform."
    ]
  },
  "mock-interviews-&-assessments": {
    title: "Mock Interviews & Assessments",
    description: "Prepare for interviews with realistic mock sessions and skill assessments.",
    details: [
      "Practice coding, technical, and HR interviews.",
      "Receive feedback on performance.",
      "Track improvement over time."
    ]
  },
  "mentorship-&-networking": {
    title: "Mentorship & Networking",
    description: "Connect with industry professionals to guide your career growth.",
    details: [
      "Find mentors in your field.",
      "Join networking events.",
      "Schedule one-on-one mentorship sessions."
    ]
  },
  // ... add all other features
};

// Optional: feature list for related links
const allFeatures = Object.keys(featureContent);

const FeatureDetail = () => {
  const { slug } = useParams();

  const feature = featureContent[slug] || {
    title: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    description: "Details for this feature will be added soon.",
    details: []
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-6 flex flex-col items-center space-y-8">
      
      {/* Header */}
      <div className="w-full max-w-5xl bg-green-100 rounded-xl p-8 shadow-md text-center">
        <h1 className="text-5xl font-extrabold text-green-700 mb-4">{feature.title}</h1>
        <p className="text-lg text-gray-700">{feature.description}</p>
      </div>

      {/* Feature Details */}
      {feature.details.length > 0 && (
        <div className="w-full max-w-5xl grid md:grid-cols-2 gap-6">
          {feature.details.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
            >
              <h3 className="text-xl font-semibold text-green-600 mb-2">• {item}</h3>
              <p className="text-gray-600">
                Detailed explanation for <span className="font-semibold">{item}</span> goes here.
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Related Features */}
      <div className="w-full max-w-5xl mt-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Explore Other Features</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {allFeatures
            .filter(f => f !== slug)
            .map((f) => (
              <Link
                key={f}
                to={`/feature/${f}`}
                className="bg-white px-4 py-2 rounded-lg shadow hover:shadow-lg hover:bg-green-500 hover:text-white transition font-semibold"
              >
                {f.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
              </Link>
            ))}
        </div>
      </div>

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
};

export default FeatureDetail;
