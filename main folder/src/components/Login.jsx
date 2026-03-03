import { useState } from "react";
import { supabase } from "../supabase";

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [branch, setBranch] = useState("");
  const [year, setYear] = useState("");

  async function signUp() {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name, branch, year }
      }
    });

    if (error) {
      alert(error.message);
    } else {
      setUser(data.user);
    }
  }

  async function signIn() {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      alert(error.message);
    } else {
      setUser(data.user);
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login / Signup</h2>

        <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <input placeholder="Name" onChange={e => setName(e.target.value)} />
        <input placeholder="Branch" onChange={e => setBranch(e.target.value)} />
        <input placeholder="Year" onChange={e => setYear(e.target.value)} />

        <button onClick={signUp}>Sign Up</button>
        <button style={{ background: "#22c55e" }} onClick={signIn}>
          Sign In
        </button>
      </div>
    </div>
  );
}
