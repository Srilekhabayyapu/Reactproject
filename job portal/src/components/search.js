export default function Search({ query, setQuery }) {
  return (
    <input
      type="text"
      placeholder="Search jobs..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      style={{ padding: "0.5rem", width: "100%", marginBottom: "1rem" }}
    />
  );
}
