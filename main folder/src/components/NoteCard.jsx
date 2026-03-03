export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <div className="note-card">
      <h4>{note.title}</h4>
      <p>{note.content}</p>
      <small>{new Date(note.created_at).toLocaleString()}</small>

      <div className="note-actions">
        <button className="edit-btn" onClick={() => onEdit(note)}>Edit</button>
        <button className="delete-btn" onClick={() => onDelete(note.id)}>Delete</button>
      </div>
    </div>
  );
}
