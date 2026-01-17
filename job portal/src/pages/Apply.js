import { useState } from "react";

export default function Apply() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [job, setJob] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert(`Applied for ${job} by ${name} (${email})`);
    setName("");
    setEmail("");
    setJob("");
  }

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Apply for a Job</h2>
      <form onSubmit={handleSubmit}>
        <input
          required
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ display: "block", margin: "0.5rem 0" }}
        />
        <input
          required
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ display: "block", margin: "0.5rem 0" }}
        />
        <input
          required
          placeholder="Job Title"
          value={job}
          onChange={(e) => setJob(e.target.value)}
          style={{ display: "block", margin: "0.5rem 0" }}
        />
        <button type="submit">Submit Application</button>
      </form>
    </div>
  );
}
