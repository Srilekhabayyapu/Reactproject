import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "1rem", background: "#333", color: "#fff" }}>
      <Link style={{ margin: "0 1rem", color: "#fff" }} to="/">Home</Link>
      <Link style={{ margin: "0 1rem", color: "#fff" }} to="/apply">Apply</Link>
    </nav>
  );
}
