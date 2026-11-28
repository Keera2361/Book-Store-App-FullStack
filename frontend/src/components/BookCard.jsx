// Genre-based cover colour gradients for placeholder covers
const GENRE_COLORS = {
  'Fiction': ['#6366f1', '#818cf8'],
  'Non-Fiction': ['#0ea5e9', '#38bdf8'],
  'Science Fiction': ['#8b5cf6', '#a78bfa'],
  'Fantasy': ['#d946ef', '#e879f9'],
  'Mystery': ['#334155', '#64748b'],
  'Thriller': ['#dc2626', '#ef4444'],
  'Romance': ['#ec4899', '#f472b6'],
  'Horror': ['#1e1b4b', '#4338ca'],
  'Biography': ['#059669', '#34d399'],
  'Self-Help': ['#f59e0b', '#fbbf24'],
  'History': ['#92400e', '#b45309'],
  'Science': ['#0d9488', '#2dd4bf'],
  'Technology': ['#3b82f6', '#60a5fa'],
  'Poetry': ['#a855f7', '#c084fc'],
  'Other': ['#6b7280', '#9ca3af'],
};

function getCoverGradient(genre) {
  const colors = GENRE_COLORS[genre] || GENRE_COLORS['Other'];
  return `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`;
}

function StarRating({ rating }) {
  const stars = [];
  const full = Math.floor(rating);
  for (let i = 0; i < 5; i++) {
    stars.push(
      <span key={i} className={`star ${i < full ? '' : 'empty'}`}>★</span>
    );
  }
  return (
    <div className="book-card-rating">
      {stars}
      <span className="rating-value">{rating.toFixed(1)}</span>
    </div>
  );
}

/**
 * Individual book card component with edit/delete overlay actions.
 */
export default function BookCard({ book, onEdit, onDelete }) {
  const hasCover = book.coverImage && book.coverImage.trim() !== '';

  return (
    <div className="book-card" id={`book-card-${book._id}`}>
      {/* Cover */}
      <div className="book-card-cover">
        {hasCover ? (
          <img
            className="book-card-cover-img"
            src={book.coverImage}
            alt={`Cover of ${book.title}`}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.style.background = getCoverGradient(book.genre);
            }}
          />
        ) : (
          <div
            className="book-card-cover-img"
            style={{
              background: getCoverGradient(book.genre),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '3rem',
              opacity: 0.5,
            }}
          >
            📖
          </div>
        )}
        <div className="book-card-cover-gradient" />

        {/* Badge */}
        {book.inStock === false ? (
          <span className="book-card-badge out-of-stock">Out of Stock</span>
        ) : (
          <span className="book-card-badge">{book.genre}</span>
        )}

        {/* Hover actions */}
        <div className="book-card-actions-overlay">
          <button
            className="btn btn-icon"
            onClick={() => onEdit(book)}
            title="Edit book"
            aria-label={`Edit ${book.title}`}
          >
            ✏️
          </button>
          <button
            className="btn btn-icon delete"
            onClick={() => onDelete(book)}
            title="Delete book"
            aria-label={`Delete ${book.title}`}
          >
            🗑️
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="book-card-body">
        <div className="book-card-genre">{book.genre}</div>
        <h3 className="book-card-title">{book.title}</h3>
        <p className="book-card-author">by {book.author}</p>
        {book.description && (
          <p className="book-card-description">{book.description}</p>
        )}
        <div className="book-card-footer">
          <span className="book-card-price">${Number(book.price).toFixed(2)}</span>
          <StarRating rating={book.rating || 0} />
        </div>
      </div>
    </div>
  );
}
