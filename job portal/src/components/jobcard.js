export default function JobCard({ job }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: "1rem", margin: "0.5rem 0" }}>
      <h3>{job.title}</h3>
      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <p>{job.description}</p>
    </div>
  );
}
