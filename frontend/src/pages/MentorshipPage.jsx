import React, { useEffect, useState } from "react";

const MentorshipPage = () => {
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const url = "https://corsproxy.io/?https://randomuser.me/api/?results=20&nat=in";

    fetch(url)
      .then(res => res.json())
      .then(data => {
        setMentors(data.results); 
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center mt-10">Loading mentors...</p>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6">Indian Mentors</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {mentors.map((m, i) => (
          <div key={i} className="bg-white p-4 rounded-xl shadow text-center hover:shadow-lg transition">
            <img src={m.picture.large} className="w-24 h-24 mx-auto rounded-full mb-3" />
            <h2 className="font-semibold text-lg">{m.name.first} {m.name.last}</h2>
            <p className="text-gray-600 text-sm">{m.location.city}, India</p>
            <p className="text-blue-600 underline text-sm">{m.email}</p>
            <button className="mt-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
              Connect
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MentorshipPage;
