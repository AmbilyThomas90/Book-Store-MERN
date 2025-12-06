import express from 'express';// import and Create routes,Handle HTTP requests (GET, POST, PUT, DELETE)
import { getAllBooks, getBookById, createBook, updateBook, deleteBook } from '../controllers/bookController.js'; /// Imports controller functions from the bookController.js file.

const router = express.Router(); // Creates a mini Express application called router.
// express.Router() -> creates a separate routing container that supports:route handling,middleware,HTTP methods

router.get('/', getAllBooks); // List all books
router.get('/:id', getBookById); // fetch one book by its MongoDB ID.(Here :id is a route parameter.)
router.post('/', createBook); // add a new book to the database.By id
router.put('/:id', updateBook);// update an existing book. 
router.delete('/:id', deleteBook); // update an existing book.By id

export default router;
// The route only forwards the request → controller → model.