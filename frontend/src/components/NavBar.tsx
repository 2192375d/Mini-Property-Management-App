import { Link } from "react-router";

export default function NavBar() {
  const navStyle: React.CSSProperties = {
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center",
    gap: "16px",
    padding: "12px 16px",
    background: "#fff",
    border: "1px solid #e6e6e6",
    borderRadius: "8px",
  };

  return (
    <div style={navStyle}>
      <Link className="nav-link" to="/">Home</Link>
      <Link className="nav-link" to="/SignIn">Sign In</Link>
      <Link className="nav-link" to="/Properties">Properties</Link>
    </div>
  );
}
