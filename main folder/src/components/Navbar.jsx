import { supabase } from "../supabase";

export default function Navbar({ setPage }) {
  async function logout() {
    await supabase.auth.signOut();
  }

  return (
    <div className="navbar">
      <h1 className="brand">Your Study Partner</h1>

      <div className="nav-buttons">
        <button onClick={() => setPage("notes")}>Notes</button>
        <button onClick={() => setPage("pyq")}>PYQs</button>
        <button onClick={() => setPage("cgpa")}>CGPA</button>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}
