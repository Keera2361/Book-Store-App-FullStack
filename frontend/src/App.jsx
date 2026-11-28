import { useState, useEffect, useCallback } from 'react';
import bookApi from './services/bookApi';
import { useToast } from './hooks/useToast';
import Navbar from './components/Navbar';
import Toolbar from './components/Toolbar';
import BookCard from './components/BookCard';
import BookFormModal from './components/BookFormModal';
import ConfirmDialog from './components/ConfirmDialog';
import Pagination from './components/Pagination';
import ToastContainer from './components/ToastContainer';
import './App.css';

function SkeletonGrid() {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton-cover" />
          <div className="skeleton-body">
            <div className="skeleton-line xs" />
            <div className="skeleton-line" />
            <div className="skeleton-line short" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  // --- State ---
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters / search
  const [searchQuery, setSearchQuery] = useState('');
  const [genre, setGenre] = useState('All');
  const [sort, setSort] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalBooks, setTotalBooks] = useState(0);

  // Modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverErrors, setServerErrors] = useState([]);

  // Confirm delete
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { toasts, addToast, removeToast } = useToast();

  // --- Debounced search ---
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // --- Fetch books ---
  const fetchBooks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { page, limit: 12 };
      if (debouncedSearch) params.search = debouncedSearch;
      if (genre !== 'All') params.genre = genre;
      if (sort) params.sort = sort;
      const res = await bookApi.getBooks(params);
      setBooks(res.data);
      setTotalPages(res.totalPages);
      setTotalBooks(res.total);
    } catch (err) {
      setError(err.message);
      addToast('error', 'Failed to load books', err.message);
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, genre, sort, addToast]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [genre, sort]);

  // --- Handlers ---
  function handleAddClick() {
    setEditingBook(null);
    setServerErrors([]);
    setIsFormOpen(true);
  }

  function handleEditClick(book) {
    setEditingBook(book);
    setServerErrors([]);
    setIsFormOpen(true);
  }

  function handleDeleteClick(book) {
    setDeleteTarget(book);
  }

  async function handleFormSubmit(data) {
    setIsSubmitting(true);
    setServerErrors([]);
    try {
      if (editingBook) {
        await bookApi.updateBook(editingBook._id, data);
        addToast('success', 'Book Updated', `"${data.title}" has been updated.`);
      } else {
        await bookApi.createBook(data);
        addToast('success', 'Book Added', `"${data.title}" has been added to the library.`);
      }
      setIsFormOpen(false);
      setEditingBook(null);
      fetchBooks();
    } catch (err) {
      if (err.response?.errors) {
        setServerErrors(err.response.errors);
      }
      addToast('error', 'Save Failed', err.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await bookApi.deleteBook(deleteTarget._id);
      addToast('success', 'Book Deleted', `"${deleteTarget.title}" has been removed.`);
      setDeleteTarget(null);
      fetchBooks();
    } catch (err) {
      addToast('error', 'Delete Failed', err.message);
    } finally {
      setIsDeleting(false);
    }
  }

  // --- Render ---
  return (
    <>
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onAddClick={handleAddClick}
      />

      <main className="main-content">
        <div className="container">
          <Toolbar
            total={totalBooks}
            genre={genre}
            sort={sort}
            onGenreChange={setGenre}
            onSortChange={setSort}
          />

          {/* Loading */}
          {loading && <SkeletonGrid />}

          {/* Error */}
          {!loading && error && (
            <div className="error-state">
              <div className="error-icon">⚠️</div>
              <h3>Something went wrong</h3>
              <p>{error}</p>
              <button className="btn btn-primary" onClick={fetchBooks}>Try Again</button>
            </div>
          )}

          {/* Empty */}
          {!loading && !error && books.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📚</div>
              <h3>No books found</h3>
              <p>
                {debouncedSearch || genre !== 'All'
                  ? 'Try adjusting your search or filters.'
                  : 'Your library is empty. Add your first book to get started!'}
              </p>
              {!debouncedSearch && genre === 'All' && (
                <button className="btn btn-primary btn-lg" onClick={handleAddClick}>
                  ＋ Add Your First Book
                </button>
              )}
            </div>
          )}

          {/* Book grid */}
          {!loading && !error && books.length > 0 && (
            <>
              <div className="book-grid">
                {books.map((book) => (
                  <BookCard
                    key={book._id}
                    book={book}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteClick}
                  />
                ))}
              </div>
              <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
            </>
          )}
        </div>
      </main>

      {/* Modals */}
      <BookFormModal
        book={editingBook}
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingBook(null);
        }}
        onSubmit={handleFormSubmit}
        isSubmitting={isSubmitting}
        serverErrors={serverErrors}
      />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Book"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
        isLoading={isDeleting}
      />

      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  );
}
