/**
 * Seed script — run once to populate the database with sample books.
 * Usage:  node seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const Book = require('./models/Book');

const sampleBooks = [
  {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    genre: 'Fiction',
    price: 12.99,
    description: 'A story of the fabulously wealthy Jay Gatsby and his love for the beautiful Daisy Buchanan, set against the backdrop of the Roaring Twenties.',
    isbn: '978-0-7432-7356-5',
    publishedYear: 1925,
    rating: 4.2,
    inStock: true,
  },
  {
    title: 'Dune',
    author: 'Frank Herbert',
    genre: 'Science Fiction',
    price: 16.99,
    description: 'Set in the distant future, Dune tells the story of Paul Atreides on the desert planet Arrakis — the only source of the most valuable substance in the universe.',
    isbn: '978-0-441-17271-9',
    publishedYear: 1965,
    rating: 4.7,
    inStock: true,
  },
  {
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    genre: 'Fiction',
    price: 14.99,
    description: 'The unforgettable novel of a childhood in a sleepy Southern town and the crisis of conscience that rocked it.',
    isbn: '978-0-06-112008-4',
    publishedYear: 1960,
    rating: 4.5,
    inStock: true,
  },
  {
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    genre: 'Science',
    price: 18.50,
    description: 'Stephen Hawking attempts to explain a range of subjects in cosmology, including the Big Bang, black holes, and light cones.',
    isbn: '978-0-553-38016-3',
    publishedYear: 1988,
    rating: 4.6,
    inStock: true,
  },
  {
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    genre: 'Fantasy',
    price: 13.99,
    description: 'Bilbo Baggins is a hobbit who enjoys a comfortable life, until the wizard Gandalf and thirteen dwarves arrive at his doorstep.',
    isbn: '978-0-547-92822-7',
    publishedYear: 1937,
    rating: 4.8,
    inStock: true,
  },
  {
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Self-Help',
    price: 16.99,
    description: 'An easy and proven way to build good habits and break bad ones. Learn how tiny changes deliver remarkable results.',
    isbn: '978-0-7352-1129-2',
    publishedYear: 2018,
    rating: 4.9,
    inStock: true,
  },
  {
    title: 'Gone Girl',
    author: 'Gillian Flynn',
    genre: 'Thriller',
    price: 11.99,
    description: 'On their fifth wedding anniversary, Nick Dunne\'s wife Amy suddenly disappears. As the investigation unfolds, dark revelations emerge.',
    isbn: '978-0-307-58836-4',
    publishedYear: 2012,
    rating: 4.1,
    inStock: false,
  },
  {
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    genre: 'History',
    price: 19.99,
    description: 'From examining the role of Homo sapiens in the global ecosystem to charting the rise of empires, Sapiens integrates history and science.',
    isbn: '978-0-06-231609-7',
    publishedYear: 2014,
    rating: 4.5,
    inStock: true,
  },
  {
    title: 'The Shining',
    author: 'Stephen King',
    genre: 'Horror',
    price: 14.50,
    description: 'Jack Torrance accepts a caretaker job at the Overlook Hotel, where a sinister presence begins to unravel his sanity.',
    isbn: '978-0-307-74386-0',
    publishedYear: 1977,
    rating: 4.3,
    inStock: true,
  },
  {
    title: 'Clean Code',
    author: 'Robert C. Martin',
    genre: 'Technology',
    price: 39.99,
    description: 'A handbook of agile software craftsmanship — the discipline of writing clean, readable, and maintainable code.',
    isbn: '978-0-13-235088-4',
    publishedYear: 2008,
    rating: 4.4,
    inStock: true,
  },
  {
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    genre: 'Romance',
    price: 9.99,
    description: 'The beloved story of Elizabeth Bennet and Mr. Darcy, exploring themes of love, reputation, and class.',
    isbn: '978-0-14-143951-8',
    publishedYear: 1813,
    rating: 4.6,
    inStock: true,
  },
  {
    title: 'Steve Jobs',
    author: 'Walter Isaacson',
    genre: 'Biography',
    price: 22.00,
    description: 'The exclusive biography of Steve Jobs based on more than forty interviews with Jobs conducted over two years.',
    isbn: '978-1-4516-4853-9',
    publishedYear: 2011,
    rating: 4.3,
    inStock: true,
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Book.deleteMany({});
    console.log('Cleared existing books');

    const inserted = await Book.insertMany(sampleBooks);
    console.log(`✅ Inserted ${inserted.length} sample books`);

    await mongoose.disconnect();
    console.log('Disconnected. Seed complete!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
}

seed();
