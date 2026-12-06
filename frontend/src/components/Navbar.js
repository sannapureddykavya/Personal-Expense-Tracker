function Navbar({ syncStatus = 'synced' }) {
    const statusLabel =
        syncStatus === 'connecting'
            ? 'Connecting...'
            : syncStatus === 'offline'
              ? 'Offline'
              : 'Synced';

    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <div>
                    <h2>Expense Tracker</h2>
                    <p>Manage your money wisely!</p>
                </div>
                <span className={`sync-badge ${syncStatus}`}>
                    <span className="sync-dot" />
                    {statusLabel}
                </span>
            </div>
        </nav>
    );
}

export default Navbar;
