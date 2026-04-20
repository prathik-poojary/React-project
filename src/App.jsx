import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import StatsBar from "./components/StatsBar";
import SearchBar from "./components/SearchBar";
import JobGrid from "./components/JobGrid";
import Loader from "./components/Loader";
import EmptyState from "./components/EmptyState";

const TITLES = ["Frontend Developer","Backend Engineer","UI/UX Designer","Data Analyst","DevOps Engineer","React Developer","Node.js Engineer","Product Manager","QA Engineer","ML Engineer"];
const COMPANIES = ["Google","Amazon","Microsoft","Flipkart","Swiggy","Razorpay","Zomato","Infosys","TCS","Wipro"];
const LOCATIONS = ["Bangalore","Mumbai","Delhi","Hyderabad","Chennai","Remote"];
const TYPES = ["Full-time","Part-time","Internship","Contract"];
const EXPERIENCE = ["Fresher","1-2 yrs","2-4 yrs","4-6 yrs","6+ yrs"];
const SALARY = ["3-5 LPA","6-9 LPA","10-14 LPA","15-20 LPA","20+ LPA"];
const POSTED = ["Today","2 days ago","1 week ago","2 weeks ago"];
const SALARY_ORDER = ["3-5 LPA","6-9 LPA","10-14 LPA","15-20 LPA","20+ LPA"];
const EXP_ORDER = ["Fresher","1-2 yrs","2-4 yrs","4-6 yrs","6+ yrs"];

function mapPost(post) {
  const company = COMPANIES[post.id % 10];
  return {
    id: post.id,
    title: TITLES[post.id % 10],
    company,
    location: LOCATIONS[post.id % 6],
    type: TYPES[post.id % 4],
    experience: EXPERIENCE[post.id % 5],
    salary: SALARY[post.id % 5],
    description: post.body.length > 120 ? post.body.slice(0, 120) + "..." : post.body,
    logo: company.slice(0, 2).toUpperCase(),
    posted: POSTED[post.id % 4],
  };
}

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchText, setSearchText] = useState("");
  const [viewMode, setViewMode] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [savedIds, setSavedIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem("savedIds") || "[]"); }
    catch { return []; }
  });

  useEffect(() => {
    setLoading(true);
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=20")
      .then(r => { if (!r.ok) throw new Error("Failed"); return r.json(); })
      .then(data => { setJobs(data.map(mapPost)); setLoading(false); })
      .catch(() => { setError("Failed to fetch jobs. Please try again."); setLoading(false); });
  }, []);

  useEffect(() => {
    localStorage.setItem("savedIds", JSON.stringify(savedIds));
  }, [savedIds]);

  const toggleSave = (id) => {
    setSavedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  let filtered = jobs.filter(j => {
    const q = searchText.toLowerCase();
    return j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q);
  });

  if (viewMode === "saved") filtered = filtered.filter(j => savedIds.includes(j.id));

  if (sortBy === "salary") {
    filtered = [...filtered].sort((a, b) => SALARY_ORDER.indexOf(b.salary) - SALARY_ORDER.indexOf(a.salary));
  } else if (sortBy === "experience") {
    filtered = [...filtered].sort((a, b) => EXP_ORDER.indexOf(a.experience) - EXP_ORDER.indexOf(b.experience));
  }

  const companies = new Set(jobs.map(j => j.company)).size;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <StatsBar total={jobs.length} showing={filtered.length} saved={savedIds.length} companies={companies} />
        <SearchBar
          searchText={searchText} setSearchText={setSearchText}
          viewMode={viewMode} setViewMode={setViewMode}
          sortBy={sortBy} setSortBy={setSortBy}
        />
        {loading ? (
          <Loader />
        ) : error ? (
          <div className="text-center py-20 text-red-500 font-medium">{error}</div>
        ) : filtered.length === 0 ? (
          <EmptyState viewMode={viewMode} searchText={searchText} />
        ) : (
          <JobGrid jobs={filtered} savedIds={savedIds} toggleSave={toggleSave} />
        )}
      </main>
    </div>
  );
}
