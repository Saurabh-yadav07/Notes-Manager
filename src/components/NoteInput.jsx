import { useState } from "react";
import "./NoteInput.css";

const NoteInput = ({ onAddNote }) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!title.trim() || !desc.trim()) return;

    const newNote = {
      id: Date.now(),
      title,
      description: desc,
    };

    onAddNote(newNote);

    setTitle("");
    setDesc("");
  };

  return (
    <form className="note-input-container" onSubmit={submitHandler}>
      <div className="input-group">
        <label>Note Title:</label>
        <input
          type="text"
          placeholder="Enter note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>Note Description:</label>
        <input
          type="text"
          placeholder="Enter note description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
      </div>

      <button type="submit" className="btn-submit">
        Add to Book
      </button>
    </form>
  );
};

export default NoteInput;
