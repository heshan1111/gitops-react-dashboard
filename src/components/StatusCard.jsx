export default function StatusCard({
  title,
  value,
  color = "bg-emerald-500",
}) {
  return (
    <div className="bg-slate-800 rounded-2xl shadow-lg p-6 border border-slate-700 hover:scale-105 transition">
      <h3 className="text-slate-400 text-sm">{title}</h3>

      <div className="flex items-center justify-between mt-4">
        <h2 className="text-2xl font-bold text-white">{value}</h2>

        <div className={`w-4 h-4 rounded-full ${color}`}></div>
      </div>
    </div>
  );
}