import { Cloud } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-slate-900 border-b border-slate-700 px-8 py-5 flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Cloud className="text-emerald-400" size={34} />
          GitOps Production Pipeline
        </h1>

        <p className="text-slate-400 mt-2">
          Automated Cloud Native Deployment Platform
        </p>
      </div>

      <div className="bg-emerald-500 text-white px-4 py-2 rounded-full font-semibold">
        🟢 Production
      </div>
    </header>
  );
}