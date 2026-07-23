import React, { useContext } from 'react';
import { assets } from '../assets/assets';
import { AppContent } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const { userData } = useContext(AppContent);
  const navigate = useNavigate();

  return (
    <section className="grid items-center gap-12 lg:grid-cols-[1.3fr_0.9fr]">
      <div className="space-y-6 px-4 sm:px-0">
        <span className="inline-flex rounded-full bg-cyan-500/15 px-4 py-1 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300 ring-1 ring-cyan-300/20">Build a stronger career</span>
        <div className="space-y-4">
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl xl:text-6xl">
            Welcome future software leaders.
          </h1>
          <p className="max-w-2xl text-lg tracking-wide text-slate-300 sm:text-xl">
            CareerMap helps CSE students choose the right tech path, build the skills employers want, and connect that journey to real opportunities.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row">
          <button
            onClick={() => navigate('/career-page')}
            className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-7 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Explore Career Paths
          </button>
          <button
            onClick={() => navigate('/career/recommendation')}
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-200"
          >
            Get personalized guidance
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl bg-slate-900/80 p-4 text-left shadow-xl shadow-slate-950/20">
            <p className="text-3xl font-semibold text-white">12+</p>
            <p className="mt-2 text-sm text-slate-400">Career tracks included</p>
          </div>
          <div className="rounded-3xl bg-slate-900/80 p-4 text-left shadow-xl shadow-slate-950/20">
            <p className="text-3xl font-semibold text-white">100%</p>
            <p className="mt-2 text-sm text-slate-400">Student-focused experience</p>
          </div>
          <div className="rounded-3xl bg-slate-900/80 p-4 text-left shadow-xl shadow-slate-950/20">
            <p className="text-3xl font-semibold text-white">Fast</p>
            <p className="mt-2 text-sm text-slate-400">Find the right path in minutes</p>
          </div>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-xl rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-xl sm:p-8">
        <div className="absolute -left-8 top-6 h-24 w-24 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute -right-10 bottom-10 h-28 w-28 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
          <img src={assets.logo} alt="CareerMap logo" className="h-12 w-12 rounded-2xl bg-slate-950/60 p-2" />
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">CareerMap</p>
            <p className="text-base font-medium text-white">Your CSE career companion</p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-3xl bg-slate-950/90 p-5">
            <img src={assets.header_img} alt="Career illustration" className="h-32 w-full rounded-3xl object-cover" />
          </div>
          <div className="space-y-4 rounded-3xl bg-slate-950/90 p-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">👋</span>
              <div>
                <p className="text-sm text-slate-400">Hello, {userData?.name || 'Tech Enthusiast'}</p>
                <p className="text-base font-semibold text-white">Ready to build your future?</p>
              </div>
            </div>
            <p className="text-sm leading-6 text-slate-400">
              Access career roadmaps, live guidance, job-ready skills, and AI-backed recommendations all in one place.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
