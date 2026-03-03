import { useEffect, useState } from "react"
import { supabase } from "../supabase"

export default function Pyq() {
  const [pyqs, setPyqs] = useState([])

  useEffect(() => {
    supabase.from("pyqs").select("*").then(({ data }) => {
      setPyqs(data)
    })
  }, [])

  return (
    <div className="card">
      <h3>PYQs</h3>
      {pyqs.map(p => (
        <div key={p.id} className="item">
          <p>{p.subject} - {p.exam_year}</p>
          <a href={p.paper_url}>View Paper</a>
        </div>
      ))}
    </div>
  )
}
