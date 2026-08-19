import profile from "../assets/profile.jpg";

export default function DeveloperCard() {
  return (
    <div className="max-w-md mx-auto bg-slate-900 border border-slate-700 rounded-2xl shadow-xl p-8 text-center hover:border-cyan-500 transition-all duration-300">

      <h2 className="text-xs uppercase tracking-[0.25em] text-slate-500 mb-6">
        About the Developer
      </h2>

      {/* Profile Image */}
      <div className="flex justify-center mb-5">
        <img
          src={profile}
          alt="Heshan Fernando"
          className="w-24 h-24 rounded-full object-cover border-4 border-cyan-500 shadow-lg shadow-cyan-500/20"
        />
      </div>

      {/* Name */}
      <h3 className="text-2xl font-bold text-white">
        Heshan Fernando
      </h3>

      <p className="text-slate-400 mt-2">
        University of Vavuniya
      </p>

      {/* Tech Stack */}
      <div className="flex flex-wrap justify-center gap-2 mt-6">

        <span className="px-3 py-1 rounded-full bg-cyan-900/50 text-cyan-300 text-xs">
          React
        </span>

        <span className="px-3 py-1 rounded-full bg-emerald-900/50 text-emerald-300 text-xs">
          FastAPI
        </span>

        <span className="px-3 py-1 rounded-full bg-blue-900/50 text-blue-300 text-xs">
          Docker
        </span>

        <span className="px-3 py-1 rounded-full bg-purple-900/50 text-purple-300 text-xs">
          Kubernetes
        </span>

        <span className="px-3 py-1 rounded-full bg-orange-900/50 text-orange-300 text-xs">
          ArgoCD
        </span>

        <span className="px-3 py-1 rounded-full bg-red-900/50 text-red-300 text-xs">
          PostgreSQL
        </span>

      </div>

      {/* GitHub Button */}
      <div className="mt-8">

        <a
          href="https://github.com/heshan1111"
          target="_blank"
          rel="noreferrer"
          className="inline-block px-8 py-3 rounded-lg bg-slate-800 hover:bg-cyan-600 transition-all duration-300 text-white font-medium"
        >
          GitHub
        </a>

      </div>

    </div>
  );
}