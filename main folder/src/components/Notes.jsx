import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import NoteCard from "./NoteCard";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

  async function fetchNotes() {
    const { data } = await supabase
      .from("notes")
      .select("*")
      .order("created_at", { ascending: false });

    setNotes(data || []);
  }

  async function deleteNote(id) {
    await supabase.from("notes").delete().eq("id", id);
    fetchNotes();
  }

  return (
    <div className="container">
      <input
        className="search"
        placeholder="Search notes..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="notes-grid">
        {notes
          .filter(n =>
            n.title.toLowerCase().includes(search.toLowerCase())
          )
          .map(note => (
            <NoteCard
              key={note.id}
              note={note}
              onDelete={deleteNote}
              onEdit={() => alert("Edit coming soon")}
            />
          ))}
      </div>
    </div>
  );
}
