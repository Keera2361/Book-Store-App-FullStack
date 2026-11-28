const express = require('express');
const router = express.Router();
const {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} = require('../controllers/bookController');
const { bookValidationRules } = require('../middleware/validators');

// GET /api/books       - List all books (with search, filter, sort, pagination)
router.get('/', getBooks);

// GET /api/books/:id   - Get single book
router.get('/:id', getBookById);

// POST /api/books      - Create a new book
router.post('/', bookValidationRules, createBook);

// PUT /api/books/:id   - Update a book
router.put('/:id', bookValidationRules, updateBook);

// DELETE /api/books/:id - Delete a book
router.delete('/:id', deleteBook);

module.exports = router;
