import JobCard from "./jobcard";

export default function JobsList({ jobs }) {
  return (
    <div>
      {jobs.length > 0 
        ? jobs.map((job) => <JobCard key={job.id} job={job} />)
        : <p>No jobs found</p>
      }
    </div>
  );
}
