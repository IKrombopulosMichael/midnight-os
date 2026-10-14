import { useState, useEffect } from 'react';

function Inventory() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('midnightos-inventory-notes');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('midnightos-inventory-notes', JSON.stringify(notes));
  }, [notes]);

  const [newNote, setNewNote] = useState('');

  function addNote() {
    if (!newNote.trim()) return;
    setNotes((prev) => [...prev, { id: Date.now(), text: newNote.trim() }]);
    setNewNote('');
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }

  return (
    <div className="page">
      <h1>Inventory</h1>
      <p>Stock levels (drinks, syrups, ingredients) are tracked in Loyverse once connected.</p>

      <div className="dashboard-note">
        Stock counts will appear here once Loyverse is connected.
      </div>

      <div className="settings-section">
        <h2 className="settings-heading">Physical Asset Notes</h2>
        <p className="settings-note">
          Things Loyverse doesn't track — missing game pieces, worn cards, damaged equipment.
        </p>

        <div className="note-input-row">
          <input
            type="text"
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="e.g. Chess set missing 2 pawns"
          />
          <button className="btn-primary" onClick={addNote}>
            Add
          </button>
        </div>

        <div className="note-list">
          {notes.map((note) => (
            <div key={note.id} className="note-item">
              <span>{note.text}</span>
              <button className="btn-danger btn-small" onClick={() => deleteNote(note.id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Inventory;