import { useState } from "react"

export default function Cgpa({ user }) {
  const [marks, setMarks] = useState([])

  if (!user) return <h3>Login required to access CGPA Calculator</h3>

  const calculate = () => {
    const sum = marks.reduce((a, b) => a + Number(b), 0)
    alert("CGPA: " + (sum / marks.length).toFixed(2))
  }

  return (
    <div className="card">
      <h3>CGPA Calculator</h3>
      <input placeholder="Enter marks comma separated"
        onChange={e => setMarks(e.target.value.split(","))}
      />
      <button onClick={calculate}>Calculate</button>
    </div>
  )
}
