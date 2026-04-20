export default function SearchBar({ searchText, setSearchText, viewMode, setViewMode, sortBy, setSortBy }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm select-none">🔍</span>
          <input
            type="text"
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            placeholder="Search by title or company..."
            className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>
        <div className="flex rounded-lg border border-slate-200 overflow-hidden shrink-0">
          <button
            onClick={() => setViewMode("all")}
            className={`px-4 py-2 text-sm font-medium transition-all ${viewMode === "all" ? "bg-blue-600 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}
          >
            All Jobs
          </button>
          <button
            onClick={() => setViewMode("saved")}
            className={`px-4 py-2 text-sm font-medium transition-all border-l border-slate-200 ${viewMode === "saved" ? "bg-blue-600 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}
          >
            Saved Jobs
          </button>
        </div>
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          className="border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white cursor-pointer shrink-0"
        >
          <option value="default">Sort: Default</option>
          <option value="salary">Salary: High to Low</option>
          <option value="experience">Experience: Low to High</option>
        </select>
      </div>
    </div>
  );
}
