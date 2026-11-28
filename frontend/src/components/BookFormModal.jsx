import { useState, useEffect } from 'react';

const GENRES = [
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

const INITIAL_FORM = {
  title: '',
  author: '',
  genre: 'Fiction',
  price: '',
  description: '',
  isbn: '',
  publishedYear: '',
  coverImage: '',
  rating: '',
  inStock: true,
};

/**
 * Modal form for creating / editing a book.
 * @param {Object} props
 * @param {Object|null} props.book - Existing book data for editing, null for create mode.
 * @param {boolean} props.isOpen
 * @param {Function} props.onClose
 * @param {Function} props.onSubmit - Called with form data
 * @param {boolean} props.isSubmitting
 * @param {Array} props.serverErrors - Array of { field, message }
 */
export default function BookFormModal({
  book,
  isOpen,
  onClose,
  onSubmit,
  isSubmitting,
  serverErrors = [],
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const isEditMode = !!book;

  // Populate form when editing
  useEffect(() => {
    if (book) {
      setForm({
        title: book.title || '',
        author: book.author || '',
        genre: book.genre || 'Fiction',
        price: book.price != null ? String(book.price) : '',
        description: book.description || '',
        isbn: book.isbn || '',
        publishedYear: book.publishedYear != null ? String(book.publishedYear) : '',
        coverImage: book.coverImage || '',
        rating: book.rating != null ? String(book.rating) : '',
        inStock: book.inStock !== false,
      });
    } else {
      setForm(INITIAL_FORM);
    }
    setErrors({});
  }, [book, isOpen]);

  // Merge server-side validation errors
  useEffect(() => {
    if (serverErrors.length > 0) {
      const errs = {};
      serverErrors.forEach((e) => {
        if (e.field) errs[e.field] = e.message;
      });
      setErrors((prev) => ({ ...prev, ...errs }));
    }
  }, [serverErrors]);

  function validate() {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    if (!form.author.trim()) newErrors.author = 'Author is required';
    if (!form.genre) newErrors.genre = 'Genre is required';
    if (!form.price) {
      newErrors.price = 'Price is required';
    } else if (isNaN(form.price) || Number(form.price) < 0) {
      newErrors.price = 'Price must be a positive number';
    }
    if (form.publishedYear && (isNaN(form.publishedYear) || Number(form.publishedYear) < 1000)) {
      newErrors.publishedYear = 'Enter a valid year';
    }
    if (form.rating && (isNaN(form.rating) || Number(form.rating) < 0 || Number(form.rating) > 5)) {
      newErrors.rating = 'Rating must be 0–5';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    // Clear field error on change
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const data = {
      ...form,
      price: Number(form.price),
      rating: form.rating ? Number(form.rating) : 0,
      publishedYear: form.publishedYear ? Number(form.publishedYear) : undefined,
    };
    // Remove empty optional fields
    if (!data.isbn) delete data.isbn;
    if (!data.publishedYear) delete data.publishedYear;
    if (!data.coverImage) delete data.coverImage;

    onSubmit(data);
  }

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEditMode ? 'Edit Book' : 'Add New Book'}</h2>
          <button className="btn btn-ghost btn-icon" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-grid">
              {/* Title */}
              <div className="form-group full-width">
                <label htmlFor="book-title" className="form-label">Title *</label>
                <input
                  id="book-title"
                  name="title"
                  type="text"
                  className={`form-input ${errors.title ? 'error' : ''}`}
                  placeholder="Enter book title"
                  value={form.title}
                  onChange={handleChange}
                />
                {errors.title && <span className="form-error">{errors.title}</span>}
              </div>

              {/* Author */}
              <div className="form-group">
                <label htmlFor="book-author" className="form-label">Author *</label>
                <input
                  id="book-author"
                  name="author"
                  type="text"
                  className={`form-input ${errors.author ? 'error' : ''}`}
                  placeholder="Author name"
                  value={form.author}
                  onChange={handleChange}
                />
                {errors.author && <span className="form-error">{errors.author}</span>}
              </div>

              {/* Genre */}
              <div className="form-group">
                <label htmlFor="book-genre" className="form-label">Genre *</label>
                <select
                  id="book-genre"
                  name="genre"
                  className={`form-select ${errors.genre ? 'error' : ''}`}
                  value={form.genre}
                  onChange={handleChange}
                >
                  {GENRES.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
                {errors.genre && <span className="form-error">{errors.genre}</span>}
              </div>

              {/* Price */}
              <div className="form-group">
                <label htmlFor="book-price" className="form-label">Price ($) *</label>
                <input
                  id="book-price"
                  name="price"
                  type="number"
                  step="0.01"
                  min="0"
                  className={`form-input ${errors.price ? 'error' : ''}`}
                  placeholder="0.00"
                  value={form.price}
                  onChange={handleChange}
                />
                {errors.price && <span className="form-error">{errors.price}</span>}
              </div>

              {/* ISBN */}
              <div className="form-group">
                <label htmlFor="book-isbn" className="form-label">ISBN</label>
                <input
                  id="book-isbn"
                  name="isbn"
                  type="text"
                  className={`form-input ${errors.isbn ? 'error' : ''}`}
                  placeholder="978-3-16-148410-0"
                  value={form.isbn}
                  onChange={handleChange}
                />
                {errors.isbn && <span className="form-error">{errors.isbn}</span>}
              </div>

              {/* Published Year */}
              <div className="form-group">
                <label htmlFor="book-year" className="form-label">Published Year</label>
                <input
                  id="book-year"
                  name="publishedYear"
                  type="number"
                  className={`form-input ${errors.publishedYear ? 'error' : ''}`}
                  placeholder="2024"
                  value={form.publishedYear}
                  onChange={handleChange}
                />
                {errors.publishedYear && <span className="form-error">{errors.publishedYear}</span>}
              </div>

              {/* Rating */}
              <div className="form-group">
                <label htmlFor="book-rating" className="form-label">Rating (0–5)</label>
                <input
                  id="book-rating"
                  name="rating"
                  type="number"
                  step="0.1"
                  min="0"
                  max="5"
                  className={`form-input ${errors.rating ? 'error' : ''}`}
                  placeholder="4.5"
                  value={form.rating}
                  onChange={handleChange}
                />
                {errors.rating && <span className="form-error">{errors.rating}</span>}
              </div>

              {/* Cover Image URL */}
              <div className="form-group full-width">
                <label htmlFor="book-cover" className="form-label">Cover Image URL</label>
                <input
                  id="book-cover"
                  name="coverImage"
                  type="url"
                  className="form-input"
                  placeholder="https://example.com/cover.jpg"
                  value={form.coverImage}
                  onChange={handleChange}
                />
              </div>

              {/* Description */}
              <div className="form-group full-width">
                <label htmlFor="book-description" className="form-label">Description</label>
                <textarea
                  id="book-description"
                  name="description"
                  className={`form-textarea ${errors.description ? 'error' : ''}`}
                  placeholder="Brief description of the book…"
                  rows={3}
                  value={form.description}
                  onChange={handleChange}
                />
                {errors.description && <span className="form-error">{errors.description}</span>}
              </div>

              {/* In Stock */}
              <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  id="book-instock"
                  name="inStock"
                  type="checkbox"
                  checked={form.inStock}
                  onChange={handleChange}
                  style={{ width: '1.1rem', height: '1.1rem', accentColor: 'var(--primary-500)' }}
                />
                <label htmlFor="book-instock" className="form-label" style={{ marginBottom: 0 }}>
                  In Stock
                </label>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting} id="submit-book-btn">
              {isSubmitting ? (
                <>
                  <span className="spinner" style={{ width: '1rem', height: '1rem', borderWidth: '2px' }} />
                  Saving…
                </>
              ) : (
                isEditMode ? 'Update Book' : 'Add Book'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
