const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Book title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    author: {
      type: String,
      required: [true, 'Author name is required'],
      trim: true,
      maxlength: [100, 'Author name cannot exceed 100 characters'],
    },
    genre: {
      type: String,
      required: [true, 'Genre is required'],
      trim: true,
      enum: {
        values: [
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
        ],
        message: '{VALUE} is not a supported genre',
      },
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
      validate: {
        validator: function (v) {
          // Allow up to 2 decimal places
          return /^\d+(\.\d{1,2})?$/.test(v.toString());
        },
        message: 'Price must have at most 2 decimal places',
      },
    },
    description: {
      type: String,
      trim: true,
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
      default: '',
    },
    isbn: {
      type: String,
      trim: true,
      unique: true,
      sparse: true,
      maxlength: [20, 'ISBN cannot exceed 20 characters'],
    },
    publishedYear: {
      type: Number,
      min: [1000, 'Published year seems too early'],
      max: [new Date().getFullYear() + 1, 'Published year cannot be in the future'],
    },
    coverImage: {
      type: String,
      trim: true,
      default: '',
    },
    rating: {
      type: Number,
      min: [0, 'Rating cannot be less than 0'],
      max: [5, 'Rating cannot exceed 5'],
      default: 0,
    },
    inStock: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for search functionality
bookSchema.index({ title: 'text', author: 'text', genre: 'text' });

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;
