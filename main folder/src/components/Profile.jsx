import { supabase } from "../supabase"

export default function Profile({ user }) {
  const logout = async () => {
    await supabase.auth.signOut()
    window.location.reload()
  }

  return (
    <div className="card">
      <h3>Profile</h3>
      <p>{user.email}</p>
      <button onClick={logout}>Logout</button>
    </div>
  )
}
