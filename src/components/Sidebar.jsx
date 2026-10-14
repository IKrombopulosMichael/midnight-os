import './Sidebar.css';

const allMenuItems = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'menu', label: 'Menu' },
  { key: 'games', label: 'Games' },
  { key: 'events', label: 'Events' },
  { key: 'staff', label: 'Staff' },
  { key: 'feedback', label: 'Feedback' },
  { key: 'customers', label: 'Customers' },
  { key: 'inventory', label: 'Inventory' },
  { key: 'analytics', label: 'Analytics' },
  { key: 'settings', label: 'Settings' },
];

const roleAccess = {
  owner: ['dashboard', 'menu', 'games', 'events', 'staff', 'feedback', 'customers', 'inventory', 'analytics', 'settings'],
  manager: ['dashboard', 'menu', 'games', 'events', 'staff', 'feedback', 'customers', 'inventory', 'analytics', 'settings'],
  hr: ['staff', 'feedback', 'customers'],
  staff: ['games', 'events', 'feedback'],
};

function Sidebar({ activePage, onNavigate, currentUser, onLogout }) {
  const allowedKeys = roleAccess[currentUser.accessRole] || [];
  const menuItems = allMenuItems.filter((item) => allowedKeys.includes(item.key));

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-bracket">[</span>
        <span className="logo-midnight">midnight</span>
        <span className="logo-underscore">_</span>
        <span className="logo-club">club</span>
        <span className="logo-bracket">]</span>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.key}
            className={`sidebar-item ${activePage === item.key ? 'active' : ''}`}
            onClick={() => onNavigate(item.key)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <span className="sidebar-user-name">{currentUser.name}</span>
          <span className="sidebar-user-role">{currentUser.accessRole}</span>
        </div>
        <button className="sidebar-logout" onClick={onLogout}>
          Log Out
        </button>
      </div>
    </div>
  );
}

export default Sidebar;