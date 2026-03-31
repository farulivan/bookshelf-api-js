import express from 'express';
import {
  addBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
} from './controller.js';

const router = express.Router();

router.post('/books', addBook);
router.get('/books', getAllBooks);
router.get('/books/:bookId', getBookById);
router.put('/books/:bookId', updateBook);
router.delete('/books/:bookId', deleteBook);

export default router;
