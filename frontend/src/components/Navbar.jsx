/**
 * Navbar component with search, logo, and add-book button.
 */
export default function Navbar({ searchQuery, onSearchChange, onAddClick }) {
  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <div className="navbar-brand">
          <div className="navbar-logo">📚</div>
          <span className="navbar-title">BookVault</span>
        </div>

        <div className="navbar-search">
          <span className="search-icon">🔍</span>
          <input
            id="search-input"
            type="text"
            className="form-input"
            placeholder="Search books by title, author, or genre…"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search books"
          />
        </div>

        <div className="navbar-actions">
          <button id="add-book-btn" className="btn btn-primary" onClick={onAddClick}>
            <span>＋</span>
            <span>Add Book</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
