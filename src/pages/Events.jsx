import { useState, useEffect } from 'react';
import initialEventsData from '../data/eventsData';

function Events() {
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('midnightos-events');
    return saved ? JSON.parse(saved) : initialEventsData;
  });

  useEffect(() => {
    localStorage.setItem('midnightos-events', JSON.stringify(events));
  }, [events]);

  const [editingEvent, setEditingEvent] = useState(null);
  const [isAddingEvent, setIsAddingEvent] = useState(false);

  function startEditing(event) {
    setEditingEvent({ ...event });
    setIsAddingEvent(false);
  }

  function startAdding() {
    setEditingEvent({
      id: `event-${Date.now()}`,
      name: { en: '', fr: '', ar: '' },
      description: { en: '', fr: '', ar: '' },
      date: '',
      time: '',
      status: 'upcoming',
    });
    setIsAddingEvent(true);
  }

  function cancelEditing() {
    setEditingEvent(null);
    setIsAddingEvent(false);
  }

  function saveEditing() {
    if (isAddingEvent) {
      setEvents((prev) => [...prev, editingEvent]);
    } else {
      setEvents((prev) => prev.map((e) => (e.id === editingEvent.id ? editingEvent : e)));
    }
    setEditingEvent(null);
    setIsAddingEvent(false);
  }

  function deleteEvent(eventId) {
    setEvents((prev) => prev.filter((e) => e.id !== eventId));
    setEditingEvent(null);
  }

  function updateField(field, value) {
    setEditingEvent((prev) => ({ ...prev, [field]: value }));
  }

  function updateLangField(field, lang, value) {
    setEditingEvent((prev) => ({
      ...prev,
      [field]: { ...prev[field], [lang]: value },
    }));
  }

  return (
    <div className="page">
      <div className="page-header-row">
        <div>
          <h1>Events</h1>
          <p>Manage tournaments, nights, and special events.</p>
        </div>
        <button className="btn-primary" onClick={startAdding}>
          + Add Event
        </button>
      </div>

      <div className="product-list">
        {events.map((event) => (
          <div key={event.id} className="product-card" onClick={() => startEditing(event)}>
            <div className="product-info">
              <h3>{event.name.en}</h3>
              <p>{event.description.en}</p>
              <p className="event-datetime">
                {event.date} at {event.time}
              </p>
            </div>
            <div className="product-meta">
              <span className={`status-badge status-event-${event.status}`}>
                {event.status === 'upcoming' && 'Upcoming'}
                {event.status === 'ongoing' && 'Ongoing'}
                {event.status === 'past' && 'Past'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {editingEvent && (
        <div className="modal-overlay" onClick={cancelEditing}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{isAddingEvent ? 'Add Event' : 'Edit Event'}</h2>

            <label>Name (English)</label>
            <input
              type="text"
              value={editingEvent.name.en}
              onChange={(e) => updateLangField('name', 'en', e.target.value)}
            />
            <label>Name (French)</label>
            <input
              type="text"
              value={editingEvent.name.fr}
              onChange={(e) => updateLangField('name', 'fr', e.target.value)}
            />
            <label>Name (Arabic)</label>
            <input
              type="text"
              value={editingEvent.name.ar}
              onChange={(e) => updateLangField('name', 'ar', e.target.value)}
            />

            <label>Description (English)</label>
            <input
              type="text"
              value={editingEvent.description.en}
              onChange={(e) => updateLangField('description', 'en', e.target.value)}
            />
            <label>Description (French)</label>
            <input
              type="text"
              value={editingEvent.description.fr}
              onChange={(e) => updateLangField('description', 'fr', e.target.value)}
            />
            <label>Description (Arabic)</label>
            <input
              type="text"
              value={editingEvent.description.ar}
              onChange={(e) => updateLangField('description', 'ar', e.target.value)}
            />

            <label>Date</label>
            <input
              type="date"
              value={editingEvent.date}
              onChange={(e) => updateField('date', e.target.value)}
            />

            <label>Time</label>
            <input
              type="time"
              value={editingEvent.time}
              onChange={(e) => updateField('time', e.target.value)}
            />

            <label>Status</label>
            <select
              value={editingEvent.status}
              onChange={(e) => updateField('status', e.target.value)}
            >
              <option value="upcoming">Upcoming</option>
              <option value="ongoing">Ongoing</option>
              <option value="past">Past</option>
            </select>

            <div className="modal-actions">
              {!isAddingEvent && (
                <button className="btn-danger" onClick={() => deleteEvent(editingEvent.id)}>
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

export default Events;