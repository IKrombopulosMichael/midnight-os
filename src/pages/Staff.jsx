import { useState, useEffect } from 'react';

function Staff({ currentUser }) {
  const [staff, setStaff] = useState(() => {
    const saved = localStorage.getItem('midnightos-staff');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('midnightos-staff', JSON.stringify(staff));
  }, [staff]);

  const [feedbackItems, setFeedbackItems] = useState([]);
  useEffect(() => {
    const saved = localStorage.getItem('midnightos-feedback');
    setFeedbackItems(saved ? JSON.parse(saved) : []);
  }, []);

  const [editingStaff, setEditingStaff] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [confirmPin, setConfirmPin] = useState('');
  const [pinError, setPinError] = useState('');

  const isHR = currentUser.accessRole === 'hr';
  const isOwner = currentUser.accessRole === 'owner';
  const isManager = currentUser.accessRole === 'manager';

  // Only Owner and Manager can create accounts directly.
  // HR's job is approving people who signed up themselves.
  const canAddStaff = isOwner || isManager;

  // Only an Owner can hand out the Owner role.
  const assignableRoles = isOwner
    ? ['owner', 'manager', 'hr', 'staff']
    : ['manager', 'hr', 'staff'];

  const roleLabels = { owner: 'Owner', manager: 'Manager', hr: 'HR', staff: 'Staff' };

  const pendingStaff = staff.filter((p) => p.accessRole === 'pending');
  const approvedStaff = staff.filter((p) => p.accessRole !== 'pending');

  // Non-owners can't open or edit an Owner's record.
  function canOpen(person) {
    return isOwner || person.accessRole !== 'owner';
  }

  function openIssueCount(personId) {
    return feedbackItems.filter(
      (f) =>
        f.category === 'staff-issue' &&
        String(f.aboutStaffId) === String(personId) &&
        f.status === 'open'
    ).length;
  }

  function startAdding() {
    if (!canAddStaff) return;
    setEditingStaff({
      id: Date.now(),
      name: '',
      email: '',
      jobTitle: '',
      startDate: '',
      accessRole: 'staff',
      pin: '',
    });
    setConfirmPin('');
    setPinError('');
    setIsAdding(true);
  }

  function startEditing(person) {
    if (!canOpen(person)) return;
    setEditingStaff({ email: '', ...person });
    setConfirmPin(person.pin);
    setPinError('');
    setIsAdding(false);
  }

  function cancelEditing() {
    setEditingStaff(null);
    setConfirmPin('');
    setPinError('');
    setIsAdding(false);
  }

  function saveEditing() {
    if (editingStaff.pin !== confirmPin) {
      setPinError("Passwords don't match.");
      return;
    }
    if (!editingStaff.pin) {
      setPinError('Password cannot be empty.');
      return;
    }
    if (!editingStaff.email.trim()) {
      setPinError('Email cannot be empty.');
      return;
    }
    if (!editingStaff.name.trim()) {
      setPinError('Name cannot be empty.');
      return;
    }
    // Safety net: only an Owner can save an Owner role.
    if (editingStaff.accessRole === 'owner' && !isOwner) {
      setPinError('Only an Owner can assign the Owner role.');
      return;
    }

    if (isAdding) {
      setStaff((prev) => [...prev, editingStaff]);
    } else {
      setStaff((prev) => prev.map((p) => (p.id === editingStaff.id ? editingStaff : p)));
    }
    setEditingStaff(null);
    setConfirmPin('');
    setPinError('');
    setIsAdding(false);
  }

  function deleteStaff(id) {
    setStaff((prev) => prev.filter((p) => p.id !== id));
    setEditingStaff(null);
  }

  function updateField(field, value) {
    setEditingStaff((prev) => ({ ...prev, [field]: value }));
  }

  function quickApprove(person, role) {
    // Safety net: pending approval can never grant Owner unless the approver is an Owner.
    if (role === 'owner' && !isOwner) return;
    setStaff((prev) =>
      prev.map((p) => (p.id === person.id ? { ...p, accessRole: role } : p))
    );
  }

  function rejectPending(personId) {
    setStaff((prev) => prev.filter((p) => p.id !== personId));
  }

  return (
    <div className="page">
      <div className="page-header-row">
        <div>
          <h1>Staff</h1>
          <p>Team members, roles, access levels, and start dates.</p>
        </div>
        {canAddStaff && (
          <button className="btn-primary" onClick={startAdding}>
            + Add Staff
          </button>
        )}
      </div>

      {isHR && pendingStaff.length > 0 && (
        <>
          <h2 className="settings-heading" style={{ marginTop: 28 }}>
            Pending Approval ({pendingStaff.length})
          </h2>
          <div className="product-list">
            {pendingStaff.map((person) => (
              <div key={person.id} className="product-card" style={{ cursor: 'default' }}>
                <div className="product-info">
                  <h3>{person.name}</h3>
                  <p>{person.email}</p>
                </div>
                <div className="product-meta">
                  <select
                    defaultValue=""
                    onChange={(e) => e.target.value && quickApprove(person, e.target.value)}
                    style={{
                      background: 'var(--carbon)',
                      border: '1px solid var(--line)',
                      color: 'var(--bone)',
                      borderRadius: 6,
                      padding: '6px 8px',
                      fontSize: 12,
                    }}
                  >
                    <option value="" disabled>
                      Assign role...
                    </option>
                    {assignableRoles.map((role) => (
                      <option key={role} value={role}>
                        {roleLabels[role]}
                      </option>
                    ))}
                  </select>
                  <button className="btn-danger btn-small" onClick={() => rejectPending(person.id)}>
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <h2 className="settings-heading" style={{ marginTop: 28 }}>
        Team
      </h2>
      <div className="product-list">
        {approvedStaff.map((person) => (
          <div
            key={person.id}
            className="product-card"
            style={{ cursor: canOpen(person) ? 'pointer' : 'default' }}
            onClick={() => startEditing(person)}
          >
            <div className="product-info">
              <h3>{person.name}</h3>
              <p>
                {person.jobTitle} · {person.accessRole}
                {openIssueCount(person.id) > 0 && (
                  <span style={{ color: 'var(--alarm)' }}>
                    {' '}
                    · {openIssueCount(person.id)} open issue(s)
                  </span>
                )}
              </p>
            </div>
            <div className="product-meta">
              <span className="event-datetime">Since {person.startDate}</span>
            </div>
          </div>
        ))}
      </div>

      {editingStaff && (
        <div className="modal-overlay" onClick={cancelEditing}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{isAdding ? 'Add Staff' : 'Edit Staff'}</h2>

            <label>Name</label>
            <input
              type="text"
              value={editingStaff.name}
              onChange={(e) => updateField('name', e.target.value)}
            />

            <label>Email</label>
            <input
              type="email"
              value={editingStaff.email}
              onChange={(e) => updateField('email', e.target.value)}
            />

            <label>Job Title</label>
            <input
              type="text"
              value={editingStaff.jobTitle}
              onChange={(e) => updateField('jobTitle', e.target.value)}
              placeholder="e.g. Barista, Cashier"
            />

            <label>Start Date</label>
            <input
              type="date"
              value={editingStaff.startDate}
              onChange={(e) => updateField('startDate', e.target.value)}
            />

            <label>Access Role</label>
            <select
              value={editingStaff.accessRole}
              onChange={(e) => updateField('accessRole', e.target.value)}
              disabled={!isAdding && editingStaff.id === currentUser.id}
            >
              {assignableRoles.map((role) => (
                <option key={role} value={role}>
                  {roleLabels[role]}
                </option>
              ))}
            </select>

            <label>Password</label>
            <input
              type="password"
              value={editingStaff.pin}
              onChange={(e) => updateField('pin', e.target.value)}
              placeholder="Choose a password"
            />

            <label>Confirm Password</label>
            <input
              type="password"
              value={confirmPin}
              onChange={(e) => setConfirmPin(e.target.value)}
              placeholder="Re-enter password"
            />

            {pinError && <p className="login-error">{pinError}</p>}

            {!isAdding && isOwner && openIssueCount(editingStaff.id) > 0 && (
              <p className="login-error" style={{ marginTop: 14 }}>
                {openIssueCount(editingStaff.id)} open staff-issue report(s) on file for this
                person. Check Feedback before deleting.
              </p>
            )}

            <div className="modal-actions">
              {!isAdding && isOwner && editingStaff.id !== currentUser.id && (
                <button className="btn-danger" onClick={() => deleteStaff(editingStaff.id)}>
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

export default Staff;