// ResumeBuilder.jsx
import React, { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { useNavigate } from 'react-router-dom'; // Added for navigation
import { API_BASE_URL } from '../config/api';

// Small reusable Field component
const Field = ({ label, name, value, onChange, placeholder = '', type = 'text' }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    {type === 'textarea' ? (
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 resize-none min-h-[84px]"
      />
    ) : (
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100"
      />
    )}
  </div>
);

// Small ChipList for skills & bullets
const ChipInput = ({ value = [], onChange, placeholder = 'Add item and press Enter' }) => {
  const [text, setText] = useState('');

  const remove = (i) => onChange(value.filter((_, idx) => idx !== i));
  const add = (v) => onChange([...value, v]);

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && text.trim()) {
      e.preventDefault();
      add(text.trim());
      setText('');
    }
    if (e.key === 'Backspace' && !text && value.length) {
      remove(value.length - 1);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-2">
        {value.map((v, i) => (
          <span key={i} className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full text-sm">
            {v}
            <button type="button" onClick={() => remove(i)} className="text-gray-500 hover:text-gray-700">×</button>
          </span>
        ))}
      </div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        className="w-full p-3 border border-gray-200 rounded-lg"
      />
    </div>
  );
};

// Resume preview template
const ResumeTemplate = React.forwardRef(({ data }, ref) => {
  const { personal, education, skills, experiences, summary } = data;

  return (
    <div ref={ref} className="max-w-3xl mx-auto bg-white p-8 text-gray-800 shadow-md rounded-lg" style={{ fontFamily: 'Inter, ui-sans-serif, system-ui' }}>
      <header className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold">{personal.fullName || 'Your Name'}</h1>
          <p className="text-sm text-gray-600">{personal.title || 'Job Title / Aspiring Role'}</p>
        </div>
        <div className="text-right text-sm text-gray-600">
          <div>{personal.email}</div>
          <div>{personal.phone}</div>
          <div>{personal.location}</div>
        </div>
      </header>

      {summary && (
        <section className="mb-4">
          <h3 className="uppercase tracking-wide text-xs text-gray-500 mb-2">Summary</h3>
          <p className="text-sm leading-relaxed">{summary}</p>
        </section>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <section className="mb-4">
            <h3 className="uppercase tracking-wide text-xs text-gray-500 mb-2">Experience</h3>
            {experiences.map((exp, i) => (
              <div key={i} className="mb-3 text-sm">
                <div className="flex justify-between font-semibold">
                  <span>{exp.company}</span>
                  <span className="text-gray-500 font-normal">{exp.duration}</span>
                </div>
                <div className="italic">{exp.role}</div>
                <ul className="list-disc ml-5 mt-1">
                  {exp.bullets.map((b, idx) => <li key={idx}>{b}</li>)}
                </ul>
              </div>
            ))}
          </section>
        </div>
        <aside className="md:col-span-1">
          <section className="mb-4">
            <h3 className="uppercase tracking-wide text-xs text-gray-500 mb-2">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((s, i) => <span key={i} className="px-2 py-1 bg-gray-100 text-xs rounded">{s}</span>)}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
});

export default function ResumeBuilder() {
  const navigate = useNavigate(); // Added for "Back to Features"
  const [step, setStep] = useState(1);
  const totalSteps = 5;

  const [personal, setPersonal] = useState({ fullName: '', email: '', phone: '', location: '', website: '', title: '', linkedin: '' });
  const [education, setEducation] = useState([]);
  const [skills, setSkills] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [summary, setSummary] = useState('');
  const previewRef = useRef(null);

  const next = () => setStep((s) => Math.min(totalSteps, s + 1));
  const back = () => setStep((s) => Math.max(1, s - 1));

  const addEducation = () => setEducation(e => [...e, { degree: '', institution: '', year: '', result: '' }]);
  const updateEducation = (i, patch) => setEducation(e => e.map((it, idx) => idx === i ? { ...it, ...patch } : it));
  const removeEducation = (i) => setEducation(e => e.filter((_, idx) => idx !== i));

  const addExperience = () => setExperiences(e => [...e, { company: '', role: '', duration: '', bullets: [] }]);
  const updateExperience = (i, patch) => setExperiences(e => e.map((it, idx) => idx === i ? { ...it, ...patch } : it));
  const removeExperience = (i) => setExperiences(e => e.filter((_, idx) => idx !== i));

  const downloadPdf = async (fileName = 'resume.pdf') => {
    if (!previewRef.current) return;
    const canvas = await html2canvas(previewRef.current, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({ unit: 'px', format: 'a4' });
    const width = pdf.internal.pageSize.getWidth();
    const height = (canvas.height * width) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, width, height);
    pdf.save(fileName);
  };

  const [aiLoading, setAiLoading] = useState(false);
  const enhanceWithAI = async () => {
    setAiLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/chat/AI`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: `Enhance this resume: ${JSON.stringify({ personal, skills, experiences })}` })
      });
      const data = await res.json();
      if (data.summary) setSummary(data.summary);
    } catch (err) {
      console.error(err);
    } finally {
      setAiLoading(false);
    }
  };

  const Step1 = (
    <div className="animate-fadeIn">
      <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
      <Field label="Full name" value={personal.fullName} onChange={(e) => setPersonal(p => ({ ...p, fullName: e.target.value }))} placeholder="Rahim" />
      <div className="grid grid-cols-2 gap-4">
        <Field label="Email" value={personal.email} onChange={(e) => setPersonal(p => ({ ...p, email: e.target.value }))} />
        <Field label="Phone" value={personal.phone} onChange={(e) => setPersonal(p => ({ ...p, phone: e.target.value }))} />
      </div>
      <Field label="Title / Target Role" value={personal.title} onChange={(e) => setPersonal(p => ({ ...p, title: e.target.value }))} placeholder="Frontend Engineer" />
    </div>
  );

  const StepContent = [null, Step1, 
    <div><h2 className="text-xl font-semibold mb-4">Education</h2>{education.map((ed, i) => (<div key={i} className="mb-4 p-3 border rounded"><Field label="Institution" value={ed.institution} onChange={(e) => updateEducation(i, { institution: e.target.value })} /><button onClick={() => removeEducation(i)} className="text-red-500 text-sm">Remove</button></div>))}<button onClick={addEducation} className="bg-blue-500 text-white px-3 py-1 rounded">Add Education</button></div>,
    <div><h2 className="text-xl font-semibold mb-4">Skills</h2><ChipInput value={skills} onChange={setSkills} /></div>,
    <div><h2 className="text-xl font-semibold mb-4">Experience</h2>{experiences.map((exp, i) => (<div key={i} className="mb-4 p-3 border rounded"><Field label="Company" value={exp.company} onChange={(e) => updateExperience(i, { company: e.target.value })} /><button onClick={() => removeExperience(i)} className="text-red-500 text-sm">Remove</button></div>))}<button onClick={addExperience} className="bg-blue-500 text-white px-3 py-1 rounded">Add Experience</button></div>,
    <div><h2 className="text-xl font-semibold mb-4">Summary</h2><Field label="Summary" type="textarea" value={summary} onChange={(e) => setSummary(e.target.value)} /><button onClick={enhanceWithAI} className="bg-indigo-600 text-white px-4 py-2 rounded mt-2" disabled={aiLoading}>{aiLoading ? 'Enhancing...' : 'Enhance with AI'}</button></div>
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* ADDED: Redirect Button to Feature List */}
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="bg-white p-6 rounded-lg shadow">
            <h1 className="text-2xl font-bold mb-4">Resume Builder</h1>
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Step {step} of {totalSteps}</span>
              </div>
              <div className="h-2 bg-gray-200 rounded overflow-hidden">
                <div className="h-full bg-blue-500 transition-all" style={{ width: `${(step / totalSteps) * 100}%` }}></div>
              </div>
            </div>

            <form onSubmit={(e) => e.preventDefault()}>
              {StepContent[step]}
              <div className="mt-6 flex justify-between">
                {step > 1 && <button type="button" onClick={back} className="px-4 py-2 bg-gray-100 rounded">← Back</button>}
                {step < totalSteps ? (
                  <button type="button" onClick={next} className="px-4 py-2 bg-blue-500 text-white rounded ml-auto">Next →</button>
                ) : (
                  <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-4 py-2 bg-green-500 text-white rounded ml-auto">Preview</button>
                )}
              </div>
            </form>
          </div>

          <div className="sticky top-6">
            <div className="bg-white p-6 rounded-lg shadow mb-4">
              <h2 className="text-lg font-semibold mb-3">Live Preview</h2>
              <button onClick={() => downloadPdf()} className="w-full px-4 py-2 mb-2 bg-indigo-600 text-white rounded">Download PDF</button>
              <div className="border rounded overflow-hidden p-2 bg-gray-50">
                <ResumeTemplate ref={previewRef} data={{ personal, education, skills, experiences, summary }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}