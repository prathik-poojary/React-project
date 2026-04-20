const stats = [
  { icon: "📋", label: "Total Jobs", key: "total" },
  { icon: "🔍", label: "Showing", key: "showing" },
  { icon: "🔖", label: "Saved", key: "saved" },
  { icon: "🏢", label: "Companies", key: "companies" },
];

export default function StatsBar({ total, showing, saved, companies }) {
  const values = { total, showing, saved, companies };
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map(s => (
        <div key={s.key} className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
          <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
            <span className="text-lg">{s.icon}</span>
            <span>{s.label}</span>
          </div>
          <div className="text-3xl font-bold text-slate-800">{values[s.key]}</div>
        </div>
      ))}
    </div>
  );
}
