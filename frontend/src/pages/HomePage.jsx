import React from "react";
import Navber from "../components/Navber";
import Header from "../components/Header";

const Home = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-50">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),_transparent_35%),radial-gradient(circle_at_80%_20%,_rgba(16,185,129,0.18),_transparent_20%)]" />
      <div className="relative z-10">
        <Navber />
        <main className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-4 py-28 sm:px-6 lg:px-8">
          <Header />

          <section className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/20 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-slate-900/90 p-6">
              <h3 className="mb-3 text-lg font-semibold text-cyan-300">Career Pathfinder</h3>
              <p className="text-sm leading-6 text-slate-300">Match your skills with trending tech roles, see the right next step, and explore curated career roadmaps.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-900/90 p-6">
              <h3 className="mb-3 text-lg font-semibold text-emerald-300">Skill Builder</h3>
              <p className="text-sm leading-6 text-slate-300">Discover the exact skills recruiters want for software, AI, cloud, and product careers.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-900/90 p-6">
              <h3 className="mb-3 text-lg font-semibold text-violet-300">Job-Ready Support</h3>
              <p className="text-sm leading-6 text-slate-300">Go from learning to landing with resume guidance, mentorship connections and interview-ready recommendations.</p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Home;
