import "./NotesList.css";

const NotesList = ({ notesList, onDelete }) => {
  return (
    <ul className="notes-list">
      {notesList.length === 0 && <p className="empty">No notes found</p>}

      {notesList.map((note) => (
        <li key={note.id} className="note-item">
          <h3>{note.title}</h3>
          <p>{note.description}</p>

          <button
            className="delete-btn"
            onClick={() => onDelete(note.id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};

export default NotesList;
