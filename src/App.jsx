import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Landing from './components/Landing';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './pages/Dashboard';
import Menu from './pages/Menu';
import Games from './pages/Games';
import Events from './pages/Events';
import Staff from './pages/Staff';
import Feedback from './pages/Feedback';
import Customers from './pages/Customers';
import Inventory from './pages/Inventory';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import './App.css';

const roleLandingPage = {
  owner: 'dashboard',
  manager: 'dashboard',
  hr: 'staff',
  staff: 'games',
};

const roleAccess = {
  owner: ['dashboard', 'menu', 'games', 'events', 'staff', 'feedback', 'customers', 'inventory', 'analytics', 'settings'],
  manager: ['dashboard', 'menu', 'games', 'events', 'staff', 'feedback', 'customers', 'inventory', 'analytics', 'settings'],
  hr: ['staff', 'feedback', 'customers'],
  staff: ['games', 'events', 'feedback'],
};

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [authScreen, setAuthScreen] = useState('landing'); // landing | login | signup
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('midnightos-current-user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('midnightos-current-user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('midnightos-current-user');
    }
  }, [currentUser]);

  function handleLogin(person) {
    setCurrentUser(person);
    setActivePage(roleLandingPage[person.accessRole] || 'dashboard');
  }

  function handleLogout() {
    setCurrentUser(null);
    setAuthScreen('landing');
  }

  if (!currentUser) {
    if (authScreen === 'login') {
      return <Login onLogin={handleLogin} />;
    }
    if (authScreen === 'signup') {
      return (
        <Signup
          onSignupComplete={() => setAuthScreen('login')}
          onBackToLanding={() => setAuthScreen('landing')}
        />
      );
    }
    return (
      <Landing
        onGoToLogin={() => setAuthScreen('login')}
        onGoToSignup={() => setAuthScreen('signup')}
      />
    );
  }

  const allowedPages = roleAccess[currentUser.accessRole] || [];
  const pageToRender = allowedPages.includes(activePage)
    ? activePage
    : roleLandingPage[currentUser.accessRole] || 'dashboard';

  function renderPage() {
    switch (pageToRender) {
      case 'dashboard':
        return <Dashboard />;
      case 'menu':
        return <Menu />;
      case 'games':
        return <Games currentUser={currentUser} />;
      case 'events':
        return <Events currentUser={currentUser} />;
            case 'staff':
        return <Staff currentUser={currentUser} />;
      case 'feedback':
        return <Feedback currentUser={currentUser} />;
      case 'customers':
        return <Customers />;
      case 'inventory':
        return <Inventory />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  }

  return (
    <div className="app">
      <Sidebar
        activePage={pageToRender}
        onNavigate={setActivePage}
        currentUser={currentUser}
        onLogout={handleLogout}
      />
      <main className="main-content">{renderPage()}</main>
    </div>
  );
}

export default App;