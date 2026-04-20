const AVATAR_COLORS = [
  "bg-violet-500","bg-blue-500","bg-emerald-500","bg-orange-500",
  "bg-pink-500","bg-teal-500","bg-red-500","bg-amber-500","bg-indigo-500","bg-cyan-500"
];
const COMPANY_LIST = ["Google","Amazon","Microsoft","Flipkart","Swiggy","Razorpay","Zomato","Infosys","TCS","Wipro"];

export default function JobCard({ job, isSaved, toggleSave }) {
  const colorIdx = COMPANY_LIST.indexOf(job.company) % AVATAR_COLORS.length;
  const avatarColor = AVATAR_COLORS[colorIdx >= 0 ? colorIdx : 0];
  return (
    <div className={`bg-white rounded-xl shadow-sm border border-slate-100 p-5 flex flex-col gap-4 transition-all hover:shadow-md hover:border-blue-200 hover:-translate-y-1 ${isSaved ? "border-l-4 border-l-blue-500" : ""}`}>
      <div className="flex items-start gap-3">
        <div className={`${avatarColor} text-white font-bold text-sm w-11 h-11 rounded-xl flex items-center justify-center shrink-0`}>
          {job.logo}
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold text-slate-800 leading-tight truncate">{job.title}</h3>
          <p className="text-slate-500 text-sm mt-0.5">{job.company}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <span className="bg-blue-50 text-blue-700 rounded-full px-3 py-1 text-xs font-medium">{job.type}</span>
        <span className="bg-emerald-50 text-emerald-700 rounded-full px-3 py-1 text-xs font-medium">📍 {job.location}</span>
        <span className="bg-orange-50 text-orange-700 rounded-full px-3 py-1 text-xs font-medium">{job.experience}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-emerald-600 font-semibold text-sm">💰 {job.salary}</span>
        <span className="text-slate-400 text-xs">{job.posted}</span>
      </div>
      <p className="text-slate-600 text-sm leading-relaxed line-clamp-2">{job.description}</p>
      <div className="flex gap-2 mt-auto pt-1">
        <button className="flex-1 border border-blue-500 text-blue-600 rounded-lg px-4 py-2 text-sm font-medium hover:bg-blue-50 transition-all">
          View Details
        </button>
        <button
          onClick={() => toggleSave(job.id)}
          className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-all ${isSaved ? "bg-blue-600 text-white hover:bg-blue-700" : "border border-slate-200 text-slate-600 hover:bg-slate-50"}`}
        >
          {isSaved ? "Saved ✅" : "Save Job"}
        </button>
      </div>
    </div>
  );
}
