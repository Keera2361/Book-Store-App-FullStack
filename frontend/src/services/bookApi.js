const API_BASE = 'http://localhost:5000/api';

/**
 * Generic fetch wrapper with error handling.
 */
async function request(url, options = {}) {
  try {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
    const data = await res.json();
    if (!res.ok) {
      const error = new Error(data.message || 'Something went wrong');
      error.response = data;
      error.status = res.status;
      throw error;
    }
    return data;
  } catch (err) {
    if (!err.status) {
      // Network error
      const error = new Error('Unable to connect to the server. Please check if the backend is running.');
      error.status = 0;
      throw error;
    }
    throw err;
  }
}

/**
 * Book API service using the Fetch API.
 */
const bookApi = {
  /**
   * Get all books with optional query params.
   * @param {Object} params - { search, genre, sort, page, limit }
   */
  getBooks: (params = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        query.append(key, value);
      }
    });
    const qs = query.toString();
    return request(`${API_BASE}/books${qs ? `?${qs}` : ''}`);
  },

  /**
   * Get a single book by ID.
   */
  getBookById: (id) => request(`${API_BASE}/books/${id}`),

  /**
   * Create a new book.
   */
  createBook: (bookData) =>
    request(`${API_BASE}/books`, {
      method: 'POST',
      body: JSON.stringify(bookData),
    }),

  /**
   * Update an existing book.
   */
  updateBook: (id, bookData) =>
    request(`${API_BASE}/books/${id}`, {
      method: 'PUT',
      body: JSON.stringify(bookData),
    }),

  /**
   * Delete a book by ID.
   */
  deleteBook: (id) =>
    request(`${API_BASE}/books/${id}`, {
      method: 'DELETE',
    }),
};

export default bookApi;
