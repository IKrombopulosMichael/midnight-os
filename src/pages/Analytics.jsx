function Analytics() {
  return (
    <div className="page">
      <h1>Analytics</h1>
      <p>Sales insights come from Loyverse. Operational insights are ours.</p>

      <div className="dashboard-note">
        Sales trends, best sellers, and revenue reports will appear here once Loyverse is connected.
      </div>

      <div className="settings-section">
        <h2 className="settings-heading">Coming Soon (Ours)</h2>
        <p className="settings-note">
          Once we have enough data: how long items sit as "Coming Soon" before launch, which
          categories get edited most, event attendance trends. Things Loyverse can't see because
          it doesn't know about events, games, or menu content lifecycle.
        </p>
      </div>
    </div>
  );
}

export default Analytics;