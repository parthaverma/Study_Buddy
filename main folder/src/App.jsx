import { useState } from "react";
import { supabase } from "./supabase";
import { useEffect } from "react";

const SUPABASE_URL = "https://zgwieehpxfkzyjrzcwfy.supabase.co"; // SAME as supabase.js
const BUCKET = "documents";

const getPublicPdfUrl = (path) => {
  return `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`;
};

const notesData = {
  CSE: {
    1: [
      {
        id: "pps",
        name: "Programming for Problem Solving",
        pdfs: [
          { title: "C Basics", file: "Notes/cse/1/pps/Complete C notes.pdf" }
        ]
      },
      {
        id: "bee",
        name: "Basics of Electrical Engineering",
        pdfs: [
          { title: "Electrical Engineering", file: "Notes/cse/1/bee/EE.pdf" }
        ]
      }
    ],

    2: [
      {
        id: "ds",
        name: "Data Structures",
        pdfs: [
          { title: "Introduction to Data Structures", file: "Notes/cse/2/ds/DS Complete.pdf" }
        ]
      },
      {
        id: "java",
        name: "Java Programming",
        pdfs: [
          { title: "Java Fundamentals", file: "Notes/cse/2/java/Java notes.pdf" }
        ]
      }
    ],

    3: [
      {
        id: "web",
        name: "Web Development",
        pdfs: [
          { title: "HTML + CSS Notes", file: "Notes/cse/3/web/Web dev.pdf" }
        ]
      },
      {
        id: "aiml",
        name: "AI & Machine Learning",
        pdfs: [
          { title: "AI & ML Basics", file: "Notes/cse/3/aiml/AI & ML DIGITAL NOTES.pdf" }
        ]
      }
    ],

    4: [
      {
        id: "python",
        name: "Python Programming",
        pdfs: [
          { title: "Complete Python Notes", file: "Notes/cse/4/python/PYTHON PROGRAMMING NOTES.pdf" }
        ]
      },
      {
        id: "dsa",
        name: "Advanced DSA",
        pdfs: [
          { title: "DSA Revision", file: "Notes/cse/4/dsa/dsa notes.pdf" }
        ]
      }
    ]
  },

  IT: {
    1: [
      {
        id: "pps",
        name: "Programming for Problem Solving",
        pdfs: [
          { title: "C Basics", file: "Notes/it/1/pps/Complete C notes.pdf" }
        ]
      },
      {
        id: "bee",
        name: "Basics of Electrical Engineering",
        pdfs: [
          { title: "Electrical Engineering", file: "Notes/it/1/bee/EE.pdf" }
        ]
      }
    ],

    2: [
      {
        id: "dbms",
        name: "Database Management Systems",
        pdfs: [
          { title: "SQL + ER Model", file: "Notes/it/2/dbms/DBMS.pdf" }
        ]
      },
      {
        id: "oops",
        name: "Object Oriented Programming",
        pdfs: [
          { title: "OOPS Concepts", file: "Notes/it/2/oops/OOPS.pdf" }
        ]
      }
    ],

    3: [
      {
        id: "java",
        name: "Java Programming",
        pdfs: [
          { title: "Advanced Java", file: "Notes/it/3/java/Java notes.pdf" }
        ]
      },
      {
        id: "ds",
        name: "Data Structures",
        pdfs: [
          { title: "DS Notes", file: "Notes/it/3/ds/DS Complete.pdf" }
        ]
      }
    ],

    4: [
      {
        id: "iot",
        name: "Internet of Things",
        pdfs: [
          { title: "IoT Fundamentals", file: "Notes/it/4/iot/IoT & Applications Digital Notes.pdf" }
        ]
      },
      {
        id: "cyber",
        name: "Cyber Security",
        pdfs: [
          { title: "Security Basics", file: "Notes/it/4/cyber/CYBER SECURITY (R18A0521).pdf" }
        ]
      }
    ]
  }
};

const pyqData = {
  CSE: {
    1: {
      pps: {
        id: "pps",
        name: "Programming for Problem Solving",
        papers: {
          2024: "PYQ/cse/1/pps/C 2024.pdf",
          2025: "PYQ/cse/1/pps/C 2025.pdf"
        }
      },
      bee: {
        id: "bee",
        name: "Basics of Electrical Engineering",
        papers: {
          2024: "PYQ/cse/1/bee/EE 2024.pdf",
          2025: "PYQ/cse/1/bee/EE 2025.pdf"
        }
      }
    },

    2: {
      ds: {
        id: "ds",
        name: "Data Structures",
        papers: {
          2024: "PYQ/cse/2/ds/ds 2024.pdf",
          2025: "PYQ/cse/2/ds/ds 2025.pdf"
        }
      },
      java: {
        id: "java",
        name: "Java Programming",
        papers: {
          2024: "PYQ/cse/2/java/java 2024.pdf",
          2025: "PYQ/cse/2/java/java 2025.pdf"
        }
      }
    },

    3: {
      web: {
        id: "web",
        name: "Web Development",
        papers: {
          2024: "PYQ/cse/3/web/web 2024.pdf",
          2025: "PYQ/cse/3/web/web 2024 1.pdf"
        }
      },
      aiml: {
        id: "aiml",
        name: "AI & Machine Learning",
        papers: {
          2024: "PYQ/cse/3/aiml/aiml 2023.pdf",
          2025: "PYQ/cse/3/aiml/aiml 2024.pdf"
        }
      }
    },

    4: {
      python: {
        id: "python",
        name: "Python Programming",
        papers: {
          2024: "PYQ/cse/4/python/python 2024.pdf",
          2025: "PYQ/cse/4/python/python 2024.pdf"
        }
      },
      dsa: {
        id: "dsa",
        name: "Advanced DSA",
        papers: {
          2024: "PYQ/cse/4/dsa/dsa 2025.pdf",
          2025: "PYQ/cse/4/dsa/dsa 2025.pdf"
        }
      }
    }
  },

  IT: {
    1: {
      pps: {
        id: "pps",
        name: "Programming for Problem Solving",
        papers: {
          2024: "PYQ/it/1/pps/C 2024.pdf",
          2025: "PYQ/it/1/pps/C 2025.pdf"
        }
      },
      bee: {
        id: "bee",
        name: "Basics of Electrical Engineering",
        papers: {
          2024: "PYQ/it/1/bee/EE 2024.pdf",
          2025: "PYQ/it/1/bee/EE 2025.pdf"
        }
      }
    },

    2: {
      dbms: {
        id: "dbms",
        name: "Database Management Systems",
        papers: {
          2024: "PYQ/it/2/dbms/dbms 2024.pdf",
          2025: "PYQ/it/2/dbms/dbms 2025.pdf"
        }
      },
      oops: {
        id: "oops",
        name: "Object Oriented Programming",
        papers: {
          2024: "PYQ/it/2/oops/oops 2024.pdf",
          2025: "PYQ/it/2/oops/oops 2025.pdf"
        }
      }
    },

    3: {
      java: {
        id: "java",
        name: "Java Programming",
        papers: {
          2024: "PYQ/it/3/java/java 2024.pdf",
          2025: "PYQ/it/3/java/java 2025.pdf"
        }
      },
      ds: {
        id: "ds",
        name: "Data Structures",
        papers: {
          2024: "PYQ/it/3/ds/ds 2024.pdf",
          2025: "PYQ/it/3/ds/ds 2025.pdf"
        }
      }
    },

    4: {
      iot: {
        id: "iot",
        name: "Internet of Things",
        papers: {
          2024: "PYQ/it/4/iot/iot 2023.pdf",
          2025: "PYQ/it/4/iot/iot 2024.pdf"
        }
      },
      cyber: {
        id: "cyber",
        name: "Cyber Security",
        papers: {
          2024: "PYQ/it/4/cyber/cyber 2023.pdf",
          2025: "PYQ/it/4/cyber/cyber 2024.pdf"
        }
      }
    }
  }
};



export default function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const [activeTab, setActiveTab] = useState("home");
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notesYear, setNotesYear] = useState("");
  const [notesBranch, setNotesBranch] = useState("");
  const [pyqYear, setPyqYear] = useState("");
  const [pyqBranch, setPyqBranch] = useState("");
  const [selectedPyqSubject, setSelectedPyqSubject] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const [form, setForm] = useState({ name: "", branch: "", year: "" });
  /* CGPA STATES */
const [subjects, setSubjects] = useState([{ credit: "", marks: "" }]);

const marksToGradePoint = (marks) => {
  const m = Number(marks);
  if (marks === "" || isNaN(m)) return null;
  if (m >= 90) return 10;
  if (m >= 75) return 9;
  if (m >= 65) return 8;
  if (m >= 55) return 7;
  if (m >= 50) return 6;
  if (m >= 45) return 5;
  if (m >= 40) return 4;
  return 0;
};

const removeSubject = (index) => {
  if (subjects.length === 1) {
    alert("At least one subject is required");
    return;
  }
  setSubjects(subjects.filter((_, i) => i !== index));
};

const addSubject = () => {
  setSubjects([...subjects, { credit: "", marks: "" }]);
};

const updateSubject = (i, field, value) => {
  const copy = [...subjects];
  copy[i][field] = value;
  setSubjects(copy);
};

const calculateCGPA = () => {
  let totalCredits = 0;
  let totalPoints = 0;

  subjects.forEach(s => {
    const c = Number(s.credit);
    const gp = marksToGradePoint(s.marks);

    if (!isNaN(c) && c > 0 && gp !== null) {
      totalCredits += c;
      totalPoints += c * gp;
    }
  });

  return totalCredits === 0 ? "0.00" : (totalPoints / totalCredits).toFixed(2);
};



  /* LOGIN */
  const login = () => { if (!form.name || !form.branch || !form.year) { alert("Fill all details"); return; } setIsAuth(true); setShowLogin(false); setActiveTab("home"); }; const logout = () => { setIsAuth(false); setActiveTab("home"); setSidebarOpen(false); };
  const pyqSubjects = isAuth
    ? Object.values(pyqData[form.branch]?.[Number(form.year)] || {})
  : Object.values(pyqData[pyqBranch]?.[pyqYear] || {});




  return (
    <>
      <style>{`
        body{margin:0;font-family:Poppins;background:#f9fafb}

        /* HEADER */
        .header{
          position:fixed;top:0;left:0;width:100%;
          height:64px;background:#4f46e5;
          color:white;display:flex;
          align-items:center;justify-content:center;
          font-size:22px;font-weight:600;
          z-index:1002;
        }

        .hamburger{
          position:fixed;top:14px;left:16px;
          font-size:22px;background:#4338ca;
          color:white;border:none;border-radius:10px;
          padding:6px 10px;cursor:pointer;z-index:1003;
        }

        /* SIDEBAR */
        .sidebar{
          position:fixed;top:64px;left:0;height:100%;
          width:230px;background:#111827;color:white;
          padding:20px;z-index:1001;
          transform:translateX(-100%);
          transition:.3s;
        }
        .sidebar.open{transform:translateX(0)}

        .side-btn{
          width:100%;padding:12px;
          background:#1f2937;color:white;
          border:none;border-radius:14px;
          margin-bottom:12px;cursor:pointer;
          transition:.25s;
        }
          
        .side-btn:hover{transform:translateY(-4px);background:#374151}
        .side-btn.active{
  background:#4f46e5;
  box-shadow:0 0 0 2px #6366f1;
  transform:translateX(6px);
}

        .container{
          padding-top:120px;
          display:flex;justify-content:center;
        }

        .card{
          width:440px;background:white;padding:28px;
          border-radius:18px;
          box-shadow:0 14px 35px rgba(0,0,0,.22)
        }

        input,select{
          width:100%;padding:10px;
          margin-top:10px;border-radius:10px;
          border:1px solid #d1d5db;
        }

        .btn{
          width:100%;padding:11px;
          border:none;color:white;
          margin-top:12px;border-radius:14px;
          cursor:pointer;
          transition:.25s;
        }
        .btn:hover{transform:translateY(-4px)}

        .purple{background:#4f46e5}
        .green{background:#22c55e}
        .red{background:#ef4444}
        .blue{background:#0ea5e9}

        .dashboard{
          display:grid;
          grid-template-columns:repeat(3,1fr);
          gap:20px;width:800px;
        }

        .dash-card{
          background:white;padding:26px;
          border-radius:18px;
          box-shadow:0 14px 30px rgba(0,0,0,.2);
          cursor:pointer;text-align:center;
          transition:.25s;
        }
        .dash-card:hover{transform:translateY(-8px)}
      `}</style>

      {/* HEADER */}
      <div className="header">Your Study Partner</div>
      <button className="hamburger" onClick={()=>setSidebarOpen(!sidebarOpen)}>☰</button>

      {/* SIDEBAR */}
      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <button
          className={`side-btn ${activeTab==="notes" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("notes");
            setSelectedSubject(null);
            setNotesYear("");
            setNotesBranch("");
  }}
>
  📘 Notes
</button>


        <button
        className={`side-btn ${activeTab==="pyq" ? "active" : ""}`}
  onClick={()=>{
    setActiveTab("pyq");
    setPyqYear("");
    setPyqBranch("");
    setSelectedPyqSubject(null);
  }}
>
  📄 PYQs
</button>


        <button
          className={`side-btn ${activeTab==="cgpa" ? "active" : ""}`}
  onClick={()=>{
    if(!isAuth) alert("Login to unlock CGPA");
    else setActiveTab("cgpa");
  }}
>
  📊 CGPA {!isAuth && "🔒"}
</button>

        {isAuth && (
          <button
    className={`side-btn ${activeTab==="profile" ? "active" : ""}`}
    onClick={()=>setActiveTab("profile")}
  >
    👤 Profile
  </button>
)}

        {isAuth && <button className="side-btn" onClick={logout}>Logout</button>}
      </div>

      <div className="container">

        {/* LOGIN */}
        {showLogin && !isAuth && (
          <div className="card">
            <h2>Login</h2>
            <input placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})}/>
            <select onChange={e=>setForm({...form,branch:e.target.value})}>
              <option value="">Select Branch</option>
              <option>CSE</option><option>IT</option>
            </select>
            <select onChange={e=>setForm({...form,year:e.target.value})}>
              <option value="">Select Year</option>
              <option>1</option><option>2</option><option>3</option><option>4</option>
            </select>
            <button className="btn purple" onClick={login}>Login</button>
            <button className="btn red" onClick={()=>setShowLogin(false)}>Skip</button>
          </div>
        )}

        {/* HOME */}
        {!showLogin && activeTab==="home" && (
          <div style={{textAlign:"center"}}>
            {isAuth && (
              <h2 style={{color:"#4f46e5"}}>Welcome, {form.name} 👋</h2>
            )}
            {!isAuth && <p style={{color:"#7c3aed"}}>Login to access full website</p>}

            {isAuth && (
              <p style={{color:"#ef4444", fontSize:"13px", marginTop:"4px"}}>
        ⚠️ Note: Refreshing the page will log you out
      </p>
    )}

            <div className="dashboard">
              <div
                className="dash-card"
                onClick={() => {
                  setActiveTab("notes");
                  setSelectedSubject(null);
                  setNotesYear("");
                  setNotesBranch("");
  }}
>
  📘 Notes
</div>

              <div className="dash-card" onClick={()=>setActiveTab("pyq")}>📄 PYQs</div>
              <div className="dash-card" onClick={()=>{
                if(!isAuth) alert("Login to unlock CGPA");
                else setActiveTab("cgpa");
              }}>📊 CGPA {!isAuth && "🔒"}</div>
            </div>

            {!isAuth && <button className="btn green" onClick={()=>setShowLogin(true)}>Login</button>}
          </div>
        )}

      
      {/* NOTES */}
{activeTab === "notes" && (
  <>
    <div className="card">
      <button
        className="btn red"
        onClick={() => {
          setActiveTab("home");
          setSelectedSubject(null);
          setNotesYear("");
          setNotesBranch("");
          setSearchQuery("");
        }}
      >
        ← Back
      </button>

      {/* NOT LOGGED IN → SELECT YEAR */}
      {!isAuth && !notesYear && (
        <>
          <h2>Select Year</h2>
          {[1, 2, 3, 4].map(y => (
            <button
              key={y}
              className="btn purple"
              onClick={() => setNotesYear(y)}
            >
              Year {y}
            </button>
          ))}
        </>
      )}

      {/* SELECT BRANCH */}
      {!isAuth && notesYear && !notesBranch && (
        <>
          <h2>Select Branch</h2>
          {Object.keys(notesData).map(b => (
            <button
              key={b}
              className="btn purple"
              onClick={() => setNotesBranch(b)}
            >
              {b}
            </button>
          ))}
        </>
      )}

      {/* SUBJECT LIST */}
{(
  (isAuth && !selectedSubject) ||
  (!isAuth && notesYear && notesBranch && !selectedSubject)
) && (
  <>
    <h2>Select Subject</h2>

    {/* 🔍 SEARCH — ONLY HERE */}
    {!isAuth && (
      <input
        type="text"
        placeholder="🔍 Search subject (e.g. Java, DBMS)"
        value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "12px",
          borderRadius: "8px",
          border: "1px solid #c7d2fe"
        }}
      />
    )}

    {/* Filter subjects */}
    {(() => {
      const subjects = (isAuth
        ? notesData[form.branch]?.[form.year]
        : notesData[notesBranch]?.[notesYear]
      )?.filter(s =>
        !isAuth
          ? s.name.toLowerCase().includes(searchQuery.toLowerCase())
          : true
      );

      if (!subjects || subjects.length === 0) {
        return <p>No subjects found 😔</p>; // your "nothing found" message
      }

      return subjects.map(s => (
        <button
          key={s.id}
          className="btn purple"
          onClick={() => setSelectedSubject(s)}
        >
          {s.name}
        </button>
      ));
    })()}
  </>
)}


      {/* PDF LIST */}
      {selectedSubject && (
        <>
          <h2>{selectedSubject.name}</h2>
          {selectedSubject.pdfs.map((p, i) => (
            <a
              key={i}
              href={getPublicPdfUrl(p.file)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="btn blue">{p.title}</button>
            </a>
          ))}

          <button
            className="btn red"
            onClick={() => setSelectedSubject(null)}
          >
            Back
          </button>
        </>
      )}
    </div>
  </>
)}


        {/* PYQs */}
{activeTab === "pyq" && (
  <div className="card">
    <button
      className="btn red"
      onClick={() => {
        setActiveTab("home");
        setPyqYear("");
        setPyqBranch("");
        setSelectedPyqSubject(null);
      }}
    >
      ← Back
    </button>

    {/* NOT LOGGED IN → YEAR */}
    {!isAuth && !pyqYear && (
      <>
        <h2>Select Year</h2>
        {[1,2,3,4].map(y=>(
          <button
            key={y}
            className="btn purple"
            onClick={()=>setPyqYear(y)}
          >
            Year {y}
          </button>
        ))}
      </>
    )}

    {/* NOT LOGGED IN → BRANCH */}
    {!isAuth && pyqYear && !pyqBranch && (
      <>
        <h2>Select Branch</h2>
        {Object.keys(pyqData).map(b=>(
          <button
            key={b}
            className="btn purple"
            onClick={()=>setPyqBranch(b)}
          >
            {b}
          </button>
        ))}
      </>
    )}

    {/* SUBJECT LIST */}
    {(
      (isAuth) ||
  (!isAuth && pyqYear && pyqBranch)
) &&
pyqSubjects &&
!selectedPyqSubject && (

  <>
    <h2>Select Subject</h2>
    {pyqSubjects.map(s => (
      <button
        key={s.id}
        className="btn purple"
        onClick={() =>
          setSelectedPyqSubject({
            id: Object.keys(
              pyqData[
                isAuth ? form.branch : pyqBranch
              ][
                isAuth ? Number(form.year) : pyqYear
              ]
            ).find(key => pyqData[
              isAuth ? form.branch : pyqBranch
            ][
              isAuth ? Number(form.year) : pyqYear
            ][key] === s),
            ...s
          })
  }
        >
        {s.name}
      </button>
    ))}
  </>
)}



    {/* YEAR-WISE PYQ */}
  {selectedPyqSubject && (
  <>
    <h2>{selectedPyqSubject.name} PYQs</h2>

    {Object.entries(selectedPyqSubject.papers).map(([year, filePath]) => (
    <a
      key={year}
      href={getPublicPdfUrl(filePath)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <button className="btn blue">📄 PYQ {year}</button>
    </a>
    ))}


    <button
      className="btn red"
      onClick={() => setSelectedPyqSubject(null)}
    >
      Back
    </button>
  </>
)}


    </div>
  )}


        {/* CGPA */}
{activeTab === "cgpa" && isAuth && (
  <div className="card">
    <button className="btn red" onClick={() => setActiveTab("home")}>
      ← Back
    </button>

    <h2>CGPA Calculator</h2>

    <h4 style={{ color: "#4f46e5", marginBottom: "12px" }}>
      Max allowed credits: 10, Max allowed marks: 0–100
    </h4>
    {subjects.map((s, i) => (
  <div
    key={i}
    style={{
      display: "grid",
      gridTemplateColumns: "30px 1fr 1fr 36px",
      gap: "10px",
      alignItems: "start",
      marginBottom: "8px"
    }}
  >
    {/* SERIAL NUMBER */}
    <div
      style={{
        width: "24px",
        height: "24px",
        borderRadius: "50%",
        background: "#4f46e5",
        color: "white",
        display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "13px"
  }}
>
  {i + 1}
</div>


    {/* CREDITS */}
    <input
      type="number"
      min={1}
      max={10}
      placeholder="Credits"
      value={s.credit}
      onChange={e => {
        const val = e.target.value;
        if(val === ""){
          updateSubject(i, "credit", "");
          return;
        }

        const num = Number(val)
        if(num >= 1 && num <= 10){
          updateSubject(i, "credit", val);
        }
      }}
    />

    {/* MARKS */}
    <div style={{ display: "flex", flexDirection: "column" }}>
      <input
        type="number"
        min={0}
        max={100}
        placeholder="Marks"
        value={s.marks}
        onChange={e => {
          const val = Number(e.target.value);
          if(val >= 0 && val <= 100){
            updateSubject(i, "marks", val);
          }
        }}
      />

      <div
        style={{
          fontSize: "12px",
          color: "#4f46e5",
          marginTop: "4px",
          minHeight: "16px"   // 👈 KEY FIX (layout stable)
        }}
      >
        {s.marks
          ? `Grade Point: ${marksToGradePoint(s.marks)}`
          : ""}
      </div>
    </div>

    {/* REMOVE BUTTON */}
    <button
      onClick={() => removeSubject(i)}
      disabled={subjects.length === 1}
      style={{
        background: subjects.length === 1 ? "#d1d5db" : "#ef4444",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: subjects.length === 1 ? "not-allowed" : "pointer",
        height: "36px"
      }}
    >
      ✕
    </button>
  </div>
))}


    <button className="btn blue" onClick={addSubject}>
      + Add Subject
    </button>

    <h3 style={{ marginTop: "12px" }}>
      CGPA: {calculateCGPA()}
    </h3>

    <h3 style={{ marginTop: "20px" }}>Grade – Marks Mapping</h3>
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <tbody>
        <tr><td>O</td><td>90–100</td><td>10</td></tr>
        <tr><td>A+</td><td>75–89</td><td>9</td></tr>
        <tr><td>A</td><td>65–74</td><td>8</td></tr>
        <tr><td>B+</td><td>55–64</td><td>7</td></tr>
        <tr><td>B</td><td>50–54</td><td>6</td></tr>
        <tr><td>C</td><td>45–49</td><td>5</td></tr>
        <tr><td>P</td><td>40-44</td><td>4</td></tr>
        <tr><td>F</td><td>Below 40</td><td>0</td></tr>
      </tbody>
    </table>
  </div>
)}


        {/* PROFILE */}
        {activeTab==="profile" && isAuth && (
          <div className="card">
            <button className="btn red" onClick={()=>setActiveTab("home")}>← Back</button>
            <h2>Profile</h2>
            <p><b>Name:</b> {form.name}</p>
            <p><b>Branch:</b> {form.branch}</p>
            <p><b>Year:</b> {form.year}</p>
          </div>
        )}
      </div>
    </>
  );
}
