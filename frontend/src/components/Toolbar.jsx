const GENRES = [
  'All',
  'Fiction',
  'Non-Fiction',
  'Science Fiction',
  'Fantasy',
  'Mystery',
  'Thriller',
  'Romance',
  'Horror',
  'Biography',
  'Self-Help',
  'History',
  'Science',
  'Technology',
  'Poetry',
  'Other',
];

const SORT_OPTIONS = [
  { value: '', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low → High' },
  { value: 'price_desc', label: 'Price: High → Low' },
  { value: 'title_asc', label: 'Title: A → Z' },
  { value: 'title_desc', label: 'Title: Z → A' },
  { value: 'rating', label: 'Top Rated' },
];

/**
 * Toolbar with book count, genre filter, and sort selector.
 */
export default function Toolbar({ total, genre, sort, onGenreChange, onSortChange }) {
  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <div className="toolbar-info">
          <h2>Library</h2>
          <p className="book-count">
            {total} {total === 1 ? 'book' : 'books'} found
          </p>
        </div>
      </div>
      <div className="toolbar-right">
        <div className="filter-group">
          <select
            id="genre-filter"
            className="form-select"
            value={genre}
            onChange={(e) => onGenreChange(e.target.value)}
            aria-label="Filter by genre"
          >
            {GENRES.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <select
            id="sort-select"
            className="form-select"
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort books"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
