import { useState, useEffect } from 'react';

function Settings() {
  return (
    <div className="page">
      <h1>Settings</h1>
      <p>System connections and preferences.</p>

      <div className="settings-section">
        <h2 className="settings-heading">Loyverse Connection</h2>
        <div className="connection-status">
          <span className="status-dot status-dot-off"></span>
          Not connected yet
        </div>
        <p className="settings-note">
          Once your Loyverse tablet is set up, connect it here to sync products, pull in sales
          data, and link loyalty cards to customer profiles.
        </p>
      </div>
    </div>
  );
}

export default Settings;