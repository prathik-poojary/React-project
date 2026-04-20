import JobCard from "./JobCard";

export default function JobGrid({ jobs, savedIds, toggleSave }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {jobs.map(job => (
        <JobCard key={job.id} job={job} isSaved={savedIds.includes(job.id)} toggleSave={toggleSave} />
      ))}
    </div>
  );
}
