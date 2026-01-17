import { useState } from "react";
import { jobsData } from "../data";
import Search from "../components/search";
import JobsList from "../components/Jobslist";

export default function Home() {
  const [query, setQuery] = useState("");

  const filteredJobs = jobsData.filter((job) =>
    job.title.toLowerCase().includes(query.toLowerCase()) ||
    job.company.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Job Listings</h2>
      <Search query={query} setQuery={setQuery} />
      <JobsList jobs={filteredJobs} />
    </div>
  );
}
