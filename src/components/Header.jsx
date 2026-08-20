function Header({ totalBuses, onTimeCount, delayedCount }) {
  return (
    <header className="dashboard-header">
      <h1>🚌 Bus Information Dashboard</h1>
      <div className="stats">
        <div className="stat-box">
          <span className="stat-number">{totalBuses}</span>
          <span className="stat-label">Total Buses</span>
        </div>
        <div className="stat-box on-time">
          <span className="stat-number">{onTimeCount}</span>
          <span className="stat-label">On Time</span>
        </div>
        <div className="stat-box delayed">
          <span className="stat-number">{delayedCount}</span>
          <span className="stat-label">Delayed</span>
        </div>
      </div>
    </header>
  );
}

export default Header;