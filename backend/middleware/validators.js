const { body } = require('express-validator');

const bookValidationRules = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Book title is required')
    .isLength({ max: 200 })
    .withMessage('Title cannot exceed 200 characters'),

  body('author')
    .trim()
    .notEmpty()
    .withMessage('Author name is required')
    .isLength({ max: 100 })
    .withMessage('Author name cannot exceed 100 characters'),

  body('genre')
    .trim()
    .notEmpty()
    .withMessage('Genre is required')
    .isIn([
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
    ])
    .withMessage('Invalid genre selected'),

  body('price')
    .notEmpty()
    .withMessage('Price is required')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),

  body('description')
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Description cannot exceed 2000 characters'),

  body('isbn')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 20 })
    .withMessage('ISBN cannot exceed 20 characters'),

  body('publishedYear')
    .optional({ values: 'falsy' })
    .isInt({ min: 1000, max: new Date().getFullYear() + 1 })
    .withMessage(`Published year must be between 1000 and ${new Date().getFullYear() + 1}`),

  body('rating')
    .optional()
    .isFloat({ min: 0, max: 5 })
    .withMessage('Rating must be between 0 and 5'),

  body('inStock').optional().isBoolean().withMessage('In stock must be true or false'),
];

module.exports = { bookValidationRules };
