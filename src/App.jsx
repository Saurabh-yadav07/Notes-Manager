import { useState } from "react";
import NoteInput from "./components/NoteInput";
import SearchFilter from "./components/SearchFilter";
import NotesList from "./components/NotesList";
import "./App.css";

const initialNotes = [
  {
    id: 1,
    title: "Book appointment",
    description: "Call the physio reception",
  },
  {
    id: 2,
    title: "Pay bills",
    description: "Recharge wifi & electricity bill",
  },
];

function App() {
  const [notes, setNotes] = useState(initialNotes);
  const [searchText, setSearchText] = useState("");

  const addNoteHandler = (newNote) => {
    setNotes((prev) => [...prev, newNote]);
  };

  const deleteNoteHandler = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Notes - Book</h1>

      <div className="stats">
        <h3>Total Notes: {notes.length}</h3>
        <h3>Showing: {filteredNotes.length}</h3>
      </div>

      <div className="all-below">
        <NoteInput onAddNote={addNoteHandler} />
        <SearchFilter setSearchText={setSearchText} />
        <NotesList notesList={filteredNotes} onDelete={deleteNoteHandler} />
      </div>
    </div>
  );
}

export default App;
