import { useState, useMemo, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Added for navigation
import { API_BASE_URL } from "../config/api";

// Helper components for the multi-step form structure

/**
 * Step Indicator Component
 */
const StepIndicator = ({ step, currentStep }) => {
  const isActive = step === currentStep;
  const isComplete = step < currentStep;

  let circleClasses = "w-8 h-8 flex items-center justify-center rounded-full font-bold transition-colors duration-300";
  let textClasses = "ml-3 text-sm hidden sm:block transition-colors duration-300";

  if (isComplete) {
    circleClasses += " bg-green-500 text-white";
    textClasses += " text-green-700";
  } else if (isActive) {
    circleClasses += " bg-blue-500 text-white shadow-md ring-4 ring-blue-200";
    textClasses += " text-blue-600 font-semibold";
  } else {
    circleClasses += " bg-gray-200 text-gray-500";
    textClasses += " text-gray-500";
  }

  return (
    <div className="flex items-center">
      <div className={circleClasses}>
        {isComplete ? (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
          </svg>
        ) : (
          step
        )}
      </div>
      <span className={textClasses}>
        {step === 1 ? "Interests & Skills" :
         step === 2 ? "Personality & Style" :
         "Goals & Lifestyle"}
      </span>
    </div>
  );
};

/**
 * Form Field Component
 */
const FormField = ({ label, name, value, onChange, placeholder, description, required = true }) => {
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const newHeight = Math.min(textareaRef.current.scrollHeight, 200);
      textareaRef.current.style.height = `${newHeight}px`;
    }
  }, [value]);

  return (
    <div className="mb-6">
      <label htmlFor={name} className="block mb-2 text-lg font-bold text-gray-800">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <p className="text-sm text-gray-500 mb-2 italic">{description}</p>
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        ref={textareaRef}
        className="w-full min-h-[6rem] p-4 text-base border border-gray-300 rounded-xl shadow-sm resize-none
                   focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500
                   transition duration-200 placeholder-gray-400"
      />
    </div>
  );
};

/**
 * Recommendation Card Component
 */
const RecommendationCard = ({ recommendation, index }) => {
  const parts = recommendation.split(' - ');
  const title = parts[0].replace(/^\d+\.\s*/, '').trim();
  const description = parts.length > 1 ? parts.slice(1).join(' - ').trim() : "";

  return (
    <div className="bg-white p-5 rounded-xl shadow-lg border-l-4 border-blue-400 transform hover:scale-[1.01] transition duration-300 ease-in-out">
      <span className="text-sm font-medium text-blue-500 mb-1 block">Recommendation #{index + 1}</span>
      <h4 className="text-xl font-bold text-gray-800 mb-2">{title}</h4>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
};

/**
 * Main Component
 */
const Recommendation = () => {
  const navigate = useNavigate(); // Hook for redirection
  const [formData, setFormData] = useState({
    Interest: "",
    skills: "",
    Personality: "",
    LearningStyle: "",
    CareerGoals: "",
    LifestyleExpectation: ""
  });

  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentStep, setCurrentStep] = useState(1);

  const totalSteps = 3;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const isCurrentStepValid = useMemo(() => {
    switch (currentStep) {
      case 1:
        return formData.Interest.trim() !== "" && formData.skills.trim() !== "";
      case 2:
        return formData.Personality.trim() !== "" && formData.LearningStyle.trim() !== "";
      case 3:
        return formData.CareerGoals.trim() !== "" && formData.LifestyleExpectation.trim() !== "";
      default:
        return false;
    }
  }, [currentStep, formData]);

  const handleNext = () => {
    if (isCurrentStepValid && currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isCurrentStepValid) return;

    setLoading(true);
    setError("");
    setRecommendations([]);

    const userMessage = `
      Hello! Here is my profile:
      Interest: ${formData.Interest}
      Skills: ${formData.skills}
      Personality: ${formData.Personality}
      LearningStyle: ${formData.LearningStyle}
      CareerGoals: ${formData.CareerGoals}
      LifestyleExpectation: ${formData.LifestyleExpectation}
        
      Based on this information, please:
      1. Recommend 3 suitable CSE related career paths for me.
      2. For each career, provide a brief 2-sentence description.
      Format as a list with each career on a new line.
    `;

    try {
      const response = await fetch(`${API_BASE_URL}/api/chat/AI`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage })
      });

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullResponse = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        chunk.split("\n").forEach(line => {
          if (line.startsWith("data: ")) {
            const dataStr = line.replace("data: ", "").trim();
            if (dataStr === "[DONE]") return;

            try {
              const dataObj = JSON.parse(dataStr);
              if (dataObj.response) {
                fullResponse += dataObj.response;
              }
            } catch (err) {
              console.error("SSE JSON parse error:", err);
            }
          }
        });
      }

      const recs = fullResponse.split("\n").filter(r => r.trim().match(/^\d+\.\s/));
      setRecommendations(recs);

    } catch (err) {
      setError("Failed to get recommendations. Please check the API connection.");
    } finally {
      setLoading(false);
    }
  };

  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl p-6 sm:p-10">
        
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

        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
            🚀 Career Compass
          </h1>
          <p className="text-lg text-gray-600">
            Get personalized career paths based on your profile.
          </p>
        </header>
        
        <hr className="mb-8 border-gray-200" />
        
        {/* Progress Bar & Steps */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-2">
            {[1, 2, 3].map(step => (
              <StepIndicator key={step} step={step} currentStep={currentStep} />
            ))}
          </div>
          <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
        
        {/* Form Container */}
        <form onSubmit={handleSubmit}>
          <div className="bg-gray-50 p-6 sm:p-8 rounded-xl shadow-inner mb-8">
            <div className={`transition-opacity duration-500 ease-in-out ${currentStep === 1 ? 'opacity-100 block' : 'opacity-0 hidden'}`}>
              <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">1. Your Core Profile</h2>
              <FormField
                label="What are your primary interests?"
                name="Interest"
                value={formData.Interest}
                onChange={handleChange}
                description="E.g., problem-solving, creative thinking, design, data analysis, leadership."
                placeholder="Describe what you love exploring without getting bored..."
              />
              <FormField
                label="Which tasks are your core skills?"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                description="E.g., debugging, public speaking, writing, financial modeling."
                placeholder="List tasks you perform comfortably and consistently..."
              />
            </div>
            
            <div className={`transition-opacity duration-500 ease-in-out ${currentStep === 2 ? 'opacity-100 block' : 'opacity-0 hidden'}`}>
              <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">2. Your Approach</h2>
              <FormField
                label="Describe your preferred work environment/routine."
                name="Personality"
                value={formData.Personality}
                onChange={handleChange}
                description="E.g., structured routines, dynamic/fast-paced tasks, collaborative teams, independent work."
                placeholder="Which routines do you love most?"
              />
              <FormField
                label="What is your best learning style?"
                name="LearningStyle"
                value={formData.LearningStyle}
                onChange={handleChange}
                description="E.g., watching videos, reading dense material, hands-on practice, mentorship."
                placeholder="How do you learn better?"
              />
            </div>

            <div className={`transition-opacity duration-500 ease-in-out ${currentStep === 3 ? 'opacity-100 block' : 'opacity-0 hidden'}`}>
              <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">3. Future Vision</h2>
              <FormField
                label="What are your career goals in the next 5 years?"
                name="CareerGoals"
                value={formData.CareerGoals}
                onChange={handleChange}
                description="E.g., leading a team, mastering a niche skill, starting my own business."
                placeholder="Where do you see yourself in the next 5 years?"
              />
              <FormField
                label="What are your key lifestyle expectations?"
                name="LifestyleExpectation"
                value={formData.LifestyleExpectation}
                onChange={handleChange}
                description="E.g., high salary priority, flexible hours, remote work, minimal travel."
                placeholder="Is work-life balance a priority for you?"
              />
            </div>
          </div>
          
          <div className="flex justify-between items-center pt-4">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="px-6 py-3 border border-gray-300 rounded-xl text-gray-700 font-semibold hover:bg-gray-100 transition duration-200"
              >
                ← Back
              </button>
            )}

            {currentStep < totalSteps && (
              <button
                type="button"
                onClick={handleNext}
                disabled={!isCurrentStepValid}
                className={`px-8 py-3 rounded-xl text-white font-semibold transition duration-200 ${isCurrentStepValid ? 'bg-blue-500 hover:bg-blue-600' : 'bg-blue-300 cursor-not-allowed'} ${currentStep === 1 ? 'ml-auto' : ''}`}
              >
                Next Step →
              </button>
            )}

            {currentStep === totalSteps && (
              <button
                type="submit"
                disabled={loading || !isCurrentStepValid}
                className={`flex items-center justify-center px-8 py-3 rounded-xl text-white font-bold transition duration-300 ml-auto ${isCurrentStepValid && !loading ? 'bg-green-500 hover:bg-green-600' : 'bg-green-300 cursor-not-allowed'}`}
              >
                {loading ? "Generating Recommendations..." : "Get Recommendations"}
              </button>
            )}
          </div>
        </form>

        {error && <div className="mt-8 p-4 bg-red-100 text-red-700 rounded-lg text-center shadow-md"><p>{error}</p></div>}

        {recommendations.length > 0 && (
          <div className="mt-10 pt-6 border-t border-gray-200">
            <h3 className="text-3xl font-bold text-gray-900 mb-6 text-center">✨ Your Personalized Career Paths</h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {recommendations.map((rec, idx) => (
                <RecommendationCard key={idx} recommendation={rec} index={idx} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Recommendation;