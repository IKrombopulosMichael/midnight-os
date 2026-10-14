import { useEffect, useState } from 'react';
import initialMenuData from '../data/menuData';
import initialGamesData from '../data/gamesData';
import initialEventsData from '../data/eventsData';

function Dashboard() {
  const [categories, setCategories] = useState([]);
  const [games, setGames] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const savedMenu = localStorage.getItem('midnightos-menu');
    setCategories(savedMenu ? JSON.parse(savedMenu) : initialMenuData);

    const savedGames = localStorage.getItem('midnightos-games');
    setGames(savedGames ? JSON.parse(savedGames) : initialGamesData);

    const savedEvents = localStorage.getItem('midnightos-events');
    setEvents(savedEvents ? JSON.parse(savedEvents) : initialEventsData);
  }, []);

  const totalProducts = categories.reduce((sum, c) => sum + c.products.length, 0);
  const publishedCategories = categories.filter((c) => c.published).length;
  const availableGames = games.filter((g) => g.status === 'available').length;
  const upcomingEvents = events.filter((e) => e.status === 'upcoming').length;

  return (
    <div className="page">
      <h1>Dashboard</h1>
      <p>Overview of Midnight Club right now.</p>

      <div className="stat-grid">
        <div className="stat-card">
          <span className="stat-label">Categories Published</span>
          <span className="stat-value">
            {publishedCategories} / {categories.length}
          </span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Total Products</span>
          <span className="stat-value">{totalProducts}</span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Games Available</span>
          <span className="stat-value">
            {availableGames} / {games.length}
          </span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Upcoming Events</span>
          <span className="stat-value">{upcomingEvents}</span>
        </div>
      </div>

      <div className="dashboard-note">
        Sales figures will appear here once Loyverse is connected.
      </div>
    </div>
  );
}

export default Dashboard;