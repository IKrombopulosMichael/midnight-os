import { useState, useEffect } from 'react';

function Feedback({ currentUser }) {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('midnightos-feedback');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('midnightos-feedback', JSON.stringify(items));
  }, [items]);

  const [staffList, setStaffList] = useState([]);
  useEffect(() => {
    const saved = localStorage.getItem('midnightos-staff');
    setStaffList(saved ? JSON.parse(saved) : []);
  }, []);

  const canManage = currentUser.accessRole !== 'staff';

  const [editingItem, setEditingItem] = useState(null);
  const [isAdding, setIsAdding] = useState(false);

  function startAdding() {
    setEditingItem({
      id: Date.now(),
      category: 'customer-complaint',
      text: '',
      status: 'open',
      aboutStaffId: '',
    });
    setIsAdding(true);
  }

  function startEditing(item) {
    if (!canManage) return;
    setEditingItem({ aboutStaffId: '', ...item });
    setIsAdding(false);
  }

  function cancelEditing() {
    setEditingItem(null);
    setIsAdding(false);
  }

  function saveEditing() {
    if (isAdding) {
      setItems((prev) => [...prev, editingItem]);
    } else {
      setItems((prev) => prev.map((i) => (i.id === editingItem.id ? editingItem : i)));
    }
    setEditingItem(null);
    setIsAdding(false);
  }

  function deleteItem(id) {
    setItems((prev) => prev.filter((i) => i.id !== id));
    setEditingItem(null);
  }

  function updateField(field, value) {
    setEditingItem((prev) => ({ ...prev, [field]: value }));
  }

  function staffName(id) {
    const person = staffList.find((s) => String(s.id) === String(id));
    return person ? person.name : null;
  }

  return (
    <div className="page">
      <div className="page-header-row">
        <div>
          <h1>Feedback</h1>
          <p>
            {canManage
              ? 'Complaints and notes logged by staff.'
              : 'Report a customer complaint or an issue.'}
          </p>
        </div>
        <button className="btn-primary" onClick={startAdding}>
          + Add Feedback
        </button>
      </div>

      {canManage && (
        <div className="product-list">
          {items.map((item) => (
            <div key={item.id} className="product-card" onClick={() => startEditing(item)}>
              <div className="product-info">
                <h3>
                  {item.category === 'customer-complaint' && 'Customer Complaint'}
                  {item.category === 'staff-issue' && 'Staff Issue'}
                  {item.category === 'general' && 'General Note'}
                  {item.category === 'staff-issue' && item.aboutStaffId && staffName(item.aboutStaffId) && (
                    <span style={{ opacity: 0.6, fontWeight: 400 }}> · {staffName(item.aboutStaffId)}</span>
                  )}
                </h3>
                <p>{item.text}</p>
              </div>
              <div className="product-meta">
                <span
                  className={`status-badge ${
                    item.status === 'open' ? 'unpublished' : 'published'
                  }`}
                >
                  {item.status === 'open' ? 'Open' : 'Resolved'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {editingItem && (
        <div className="modal-overlay" onClick={cancelEditing}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{isAdding ? 'Add Feedback' : 'Edit Feedback'}</h2>

            <label>Category</label>
            <select
              value={editingItem.category}
              onChange={(e) => updateField('category', e.target.value)}
            >
              <option value="customer-complaint">Customer Complaint</option>
              <option value="staff-issue">Staff Issue</option>
              <option value="general">General Note</option>
            </select>

            {editingItem.category === 'staff-issue' && (
              <>
                <label>About Staff Member</label>
                <select
                  value={editingItem.aboutStaffId}
                  onChange={(e) => updateField('aboutStaffId', e.target.value)}
                >
                  <option value="">Select staff member...</option>
                  {staffList
                    .filter((s) => s.accessRole !== 'pending' && s.id !== currentUser.id)
                    .map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                </select>
              </>
            )}

            <label>Details</label>
            <input
              type="text"
              value={editingItem.text}
              onChange={(e) => updateField('text', e.target.value)}
              placeholder="What happened?"
            />

            {canManage && (
              <>
                <label>Status</label>
                <select
                  value={editingItem.status}
                  onChange={(e) => updateField('status', e.target.value)}
                >
                  <option value="open">Open</option>
                  <option value="resolved">Resolved</option>
                </select>
              </>
            )}

            <div className="modal-actions">
              {!isAdding && canManage && (
                <button className="btn-danger" onClick={() => deleteItem(editingItem.id)}>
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

export default Feedback;