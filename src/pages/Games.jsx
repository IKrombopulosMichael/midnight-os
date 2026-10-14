import { useState, useEffect } from 'react';
import initialGamesData from '../data/gamesData';

function Games({ currentUser }) {
  const [games, setGames] = useState(() => {
    const saved = localStorage.getItem('midnightos-games');
    return saved ? JSON.parse(saved) : initialGamesData;
  });

  useEffect(() => {
    localStorage.setItem('midnightos-games', JSON.stringify(games));
  }, [games]);

  const canEdit = currentUser.accessRole !== 'staff';

  const [editingGame, setEditingGame] = useState(null);
  const [isAddingGame, setIsAddingGame] = useState(false);

  function startEditing(game) {
    if (!canEdit) return;
    setEditingGame({ ...game });
    setIsAddingGame(false);
  }

  function startAdding() {
    setEditingGame({
      id: `game-${Date.now()}`,
      name: { en: '', fr: '', ar: '' },
      description: { en: '', fr: '', ar: '' },
      status: 'available',
    });
    setIsAddingGame(true);
  }

  function cancelEditing() {
    setEditingGame(null);
    setIsAddingGame(false);
  }

  function saveEditing() {
    if (isAddingGame) {
      setGames((prev) => [...prev, editingGame]);
    } else {
      setGames((prev) => prev.map((g) => (g.id === editingGame.id ? editingGame : g)));
    }
    setEditingGame(null);
    setIsAddingGame(false);
  }

  function deleteGame(gameId) {
    setGames((prev) => prev.filter((g) => g.id !== gameId));
    setEditingGame(null);
  }

  function updateField(field, value) {
    setEditingGame((prev) => ({ ...prev, [field]: value }));
  }

  function updateLangField(field, lang, value) {
    setEditingGame((prev) => ({
      ...prev,
      [field]: { ...prev[field], [lang]: value },
    }));
  }

  return (
    <div className="page">
      <div className="page-header-row">
        <div>
          <h1>Games</h1>
          <p>
            {canEdit
              ? 'Manage board games and activities.'
              : 'Board games and activities available today.'}
          </p>
        </div>
        {canEdit && (
          <button className="btn-primary" onClick={startAdding}>
            + Add Game
          </button>
        )}
      </div>

      <div className="product-list">
        {games.map((game) => (
          <div
            key={game.id}
            className="product-card"
            style={{ cursor: canEdit ? 'pointer' : 'default' }}
            onClick={() => startEditing(game)}
          >
            <div className="product-info">
              <h3>{game.name.en}</h3>
              <p>{game.description.en}</p>
            </div>
            <div className="product-meta">
              <span className={`status-badge status-${game.status}`}>
                {game.status === 'available' && 'Available'}
                {game.status === 'unavailable' && 'Unavailable'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {editingGame && canEdit && (
        <div className="modal-overlay" onClick={cancelEditing}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{isAddingGame ? 'Add Game' : 'Edit Game'}</h2>

            <label>Name (English)</label>
            <input
              type="text"
              value={editingGame.name.en}
              onChange={(e) => updateLangField('name', 'en', e.target.value)}
            />
            <label>Name (French)</label>
            <input
              type="text"
              value={editingGame.name.fr}
              onChange={(e) => updateLangField('name', 'fr', e.target.value)}
            />
            <label>Name (Arabic)</label>
            <input
              type="text"
              value={editingGame.name.ar}
              onChange={(e) => updateLangField('name', 'ar', e.target.value)}
            />

            <label>Description (English)</label>
            <input
              type="text"
              value={editingGame.description.en}
              onChange={(e) => updateLangField('description', 'en', e.target.value)}
            />
            <label>Description (French)</label>
            <input
              type="text"
              value={editingGame.description.fr}
              onChange={(e) => updateLangField('description', 'fr', e.target.value)}
            />
            <label>Description (Arabic)</label>
            <input
              type="text"
              value={editingGame.description.ar}
              onChange={(e) => updateLangField('description', 'ar', e.target.value)}
            />

            <label>Status</label>
            <select
              value={editingGame.status}
              onChange={(e) => updateField('status', e.target.value)}
            >
              <option value="available">Available</option>
              <option value="unavailable">Unavailable</option>
            </select>

            <div className="modal-actions">
              {!isAddingGame && (
                <button className="btn-danger" onClick={() => deleteGame(editingGame.id)}>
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

export default Games;