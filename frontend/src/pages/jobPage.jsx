import { useEffect, useState } from "react";
import axios from "axios";
//import { useSearchParams } from "react-router-dom";
import { useSearchParams, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config/api";

// Standardizing tags for the dropdown
const jobTags = [
  "backend", "frontend", "fullstack", "AI/ML", "cybersecurity",
  "data analysis", "cloud", "data engineering", "sql", "blockchain",
  "UI/UX", "research", "automation", "computer science", "big data", "data security"
];

export default function JobsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const selectedTag = searchParams.get("tag") || "";

  useEffect(() => {
    let isMounted = true;

    const fetchJobs = async () => {
      setLoading(true);
      setError("");
      setJobs([]); // Clear previous data for better UX

      try {
        // LOGIC CHANGE: If tag exists, search by tag. If not, fetch all/default jobs.
        let url = `${API_BASE_URL}/api/jobs/tech`;
        if (selectedTag) {
          url += `?tag=${encodeURIComponent(selectedTag)}`;
        }

        const response = await axios.get(url);

        if (isMounted) {
          if (response.data && response.data.success) {
            // Ensure jobs is an array
            const jobsData = Array.isArray(response.data.jobs) ? response.data.jobs : [];
            setJobs(jobsData);
            if (jobsData.length === 0 && selectedTag) {
              setError("No jobs found for this category. Try selecting a different one.");
            }
          } else {
            setJobs([]);
            setError("No jobs found.");
          }
        }
      } catch (err) {
        if (isMounted) {
          setJobs([]);
          // Provide more helpful error messages
          if (err.response) {
            // Server responded with error status
            setError(err.response.data?.message || "Failed to fetch jobs. Please try again.");
          } else if (err.request) {
            // Request made but no response received
            setError("Unable to connect to server. Please check your connection.");
          } else {
            // Something else happened
            setError("Please select a valid category or try again later.");
          }
          console.error("Error fetching jobs:", err);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchJobs();

    return () => {
      isMounted = false;
    };
  }, [selectedTag]);

  const handleTagSelect = (e) => {
    const tag = e.target.value;
    // If value is empty (default), remove tag from URL to show all jobs
    if (tag === "") {
      setSearchParams({});
    } else {
      setSearchParams({ tag });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Navigation Button */}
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
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
            Explore Tech Careers
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find the perfect role in software development, data science, and more.
          </p>
        </div>

        {/* Filter Section */}
        <div className="flex justify-center mb-10">
          <div className="relative w-full max-w-xs">
            <select
              value={selectedTag}
              onChange={handleTagSelect}
              className="block w-full bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-8 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none transition-all cursor-pointer"
            >
              <option value="">All Categories</option>
              {jobTags.map((tag) => (
                <option key={tag} value={tag}>
                  {tag.charAt(0).toUpperCase() + tag.slice(1)}
                </option>
              ))}
            </select>
            {/* Custom arrow icon for select */}
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        </div>

        {/* Loading / Error States */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        )}
        
        {error && (
          <div className="text-center py-10 bg-red-50 rounded-lg border border-red-200">
            <p className="text-red-600 font-medium">{error}</p>
          </div>
        )}

        {!loading && jobs.length === 0 && !error && (
          <div className="text-center py-20">
             <p className="text-gray-500 text-lg">No jobs found. Try selecting a different category.</p>
          </div>
        )}

        {/* Job Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {jobs.map((job) => {
              // Safety check: ensure job has required properties
              if (!job || !job.id) return null;
              
              return (
              <div
                key={job.id}
                // flex flex-col h-full ensures all cards are same height and content stretches
                className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 flex flex-col h-full overflow-hidden"
              >
                <div className="p-6 flex flex-col flex-grow">
                  
                  {/* Header: Logo & Title */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1 min-w-0 pr-4">
                      <h2 className="text-lg font-bold text-gray-900 truncate" title={job.title}>
                        {job.title}
                      </h2>
                      <p className="text-sm font-medium text-gray-500 truncate">
                        {job.company_name}
                      </p>
                    </div>
                    {job.company_logo_url ? (
                      <img
                        src={job.company_logo_url}
                        alt="Logo"
                        className="w-12 h-12 object-contain bg-gray-50 rounded-lg p-1 border border-gray-100 flex-shrink-0"
                      />
                    ) : (
                       <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 text-gray-400 font-bold text-xs">
                         N/A
                       </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="mb-4 space-y-2">
                    <div className="flex items-center text-sm text-gray-600">
                      <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                      <span className="truncate">{job.candidate_required_location}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                      <span>{job.job_type}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  {job.tags && Array.isArray(job.tags) && job.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-auto mb-6">
                      {job.tags.slice(0, 3).map((tag, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100"
                        >
                          {tag}
                        </span>
                      ))}
                      {job.tags.length > 3 && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-600">
                          +{job.tags.length - 3}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Button - Pushed to bottom via mt-auto in parent logic, but here it's separate block */}
                </div>
                
                {/* Footer / Button Area - Always at bottom */}
                <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 mt-auto">
                   <a
                    href={job.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors duration-200 shadow-sm hover:shadow"
                  >
                    View Details
                  </a>
                </div>

              </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}