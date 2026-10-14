import { useState, useEffect } from 'react';

function Customers() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('midnightos-customer-notes');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('midnightos-customer-notes', JSON.stringify(notes));
  }, [notes]);

  const [editingNote, setEditingNote] = useState(null);
  const [isAdding, setIsAdding] = useState(false);

  function startAdding() {
    setEditingNote({ id: Date.now(), name: '', note: '' });
    setIsAdding(true);
  }

  function startEditing(note) {
    setEditingNote({ ...note });
    setIsAdding(false);
  }

  function cancelEditing() {
    setEditingNote(null);
    setIsAdding(false);
  }

  function saveEditing() {
    if (isAdding) {
      setNotes((prev) => [...prev, editingNote]);
    } else {
      setNotes((prev) => prev.map((n) => (n.id === editingNote.id ? editingNote : n)));
    }
    setEditingNote(null);
    setIsAdding(false);
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    setEditingNote(null);
  }

  return (
    <div className="page">
      <div className="page-header-row">
        <div>
          <h1>Customers</h1>
          <p>Regulars, preferences, and notes — not synced with Loyverse.</p>
        </div>
        <button className="btn-primary" onClick={startAdding}>
          + Add Note
        </button>
      </div>

      <div className="product-list">
        {notes.map((n) => (
          <div key={n.id} className="product-card" onClick={() => startEditing(n)}>
            <div className="product-info">
              <h3>{n.name}</h3>
              <p>{n.note}</p>
            </div>
          </div>
        ))}
      </div>

      {editingNote && (
        <div className="modal-overlay" onClick={cancelEditing}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{isAdding ? 'Add Customer Note' : 'Edit Customer Note'}</h2>

            <label>Name</label>
            <input
              type="text"
              value={editingNote.name}
              onChange={(e) => setEditingNote({ ...editingNote, name: e.target.value })}
            />

            <label>Note</label>
            <input
              type="text"
              value={editingNote.note}
              onChange={(e) => setEditingNote({ ...editingNote, note: e.target.value })}
              placeholder="e.g. Regular, always orders cappuccino. Booked birthday for June 20."
            />

            <div className="modal-actions">
              {!isAdding && (
                <button className="btn-danger" onClick={() => deleteNote(editingNote.id)}>
                  Delete
                </button>
              )}
              <button className="btn-secondary" onClick={cancelEditing}>
                Cancel
              </button>
              <button className="btn-primary" onClick={saveEditing}>
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Customers;