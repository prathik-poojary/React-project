export default function EmptyState({ viewMode, searchText }) {
  const isSavedEmpty = viewMode === "saved" && !searchText;
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-3 text-center">
      <span className="text-6xl">{isSavedEmpty ? "🔖" : "📭"}</span>
      <h3 className="text-xl font-semibold text-slate-700">
        {isSavedEmpty ? "No saved jobs yet" : "No jobs found"}
      </h3>
      <p className="text-slate-400 text-sm max-w-xs">
        {isSavedEmpty
          ? "Save jobs you're interested in and they'll appear here."
          : `No results for "${searchText}". Try a different title or company name.`}
      </p>
    </div>
  );
}
