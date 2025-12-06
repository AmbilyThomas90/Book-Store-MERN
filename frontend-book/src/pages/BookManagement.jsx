import React, { useState, useEffect } from "react"; //Imports the React library and hooks
//* useState → lets you store/update component data.
//* useEffect → lets you run code when the page loads.(Without these, functional components cannot store UI data or fetch API data.)

import axios from "axios"; // Imports Axios, an HTTP client used to call backend APIs.

function BookManagement() { //Creates a new component called BookManagement function.
  // state vars
  //books = array of book objects from the backend.
  //setBooks() = updates that array.
    const [books, setBooks] = useState([]);
  
  // Form inputs for new book or Form data state for adding new books
  //Needed to store user-typed values.
  //Controlled input ensures UI always reflects the state.
  const [form, setForm] = useState({
    title: "",
    author: "",
    publicationYear: "",
    price: "",
    description: "",
  });

  // Editing states or For editing a book
  //If editingBookId === a book's _id → show edit form.
  //If null → show normal list.
  const [editingBookId, setEditingBookId] = useState(null);

  const [editForm, setEditForm] = useState({
    title: "",
    author: "",
    publicationYear: "",
    price: "",
    description: "",
  });   //Keeps editing form separate from adding form.

  const API_URL = "http://localhost:5000/api/books";

  // Load all books
  useEffect(() => {   //Component loads → useEffect runs automatically.
    axios
      .get(API_URL)  //Calls backend GET /api/books.
      .then((res) => setBooks(res.data))  //If success → updates books.
      .catch((err) => console.error(err)); //If failure → logs error.
  }, []);   //Empty dependency [] ensures it runs once.

  // Update form state dynamically
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value }); //Copies previous form {...form}  OR
    // and Makes a generic handler for ALL inputs  (No need to write separate functions for title/author/etc.)
  };

//Handile input changes
  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  // Create book
  const addBook = async (e) => {
    e.preventDefault();

    try {
        //Sends form data to backend → creates new book.
      const res = await axios.post("http://localhost:5000/api/books/", form);
      // Adds new book to the list without refetching.
      setBooks([...books, res.data]);

      // Reset form OR Clears the input fields after submit.
      setForm({
        title: "",
        author: "",
        publicationYear: "",
        price: "",
        description: "",
      });
    } catch (error) {
      console.error("Error adding book", error);
    }
  };

  // Start editing
  //Shows the edit form for selected book.
  const startEditing = (book) => {
    setEditingBookId(book._id);
    setEditForm({    //Prefill editForm with existing book values.
      title: book.title,
      author: book.author,
      publicationYear: book.publicationYear,
      price: book.price,
      description: book.description,
    }); //Allows user to modify details.
  };

  // Update book
  const updateBook = async (e, id) => {
    e.preventDefault();// Prevents form submission reload. (note:avaScript and AJAX, to send form data to a server without causing the web page to refresh or navigate to a new page. )
    try {
      const res = await axios.put(`${API_URL}/${id}`, editForm);

      setBooks(   ///Replaces only updated book.
        books.map((book) =>
          book._id === id ? res.data : book
        )
      );

      setEditingBookId(null);
    } catch (error) {
      console.error("Error updating", error);
    }
  };

  // Delete book  
  //Removes the deleted book from state.
  const deleteBook = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setBooks(books.filter((book) => book._id !== id));
      
     // res.status(200).send({ message: "Book Deleted successfully" });
    } catch (error) {
      console.error("Error deleting book", error);
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Book Management</h1>

      {/* Add Book */}
      <div className="bg-white shadow p-6 rounded mb-8">
        <h2 className="text-xl font-semibold mb-4">Add New Book</h2>

        <form onSubmit={addBook} className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <input
            name="title"
            placeholder="Title"
            className="p-3 border rounded"
            value={form.title}
            onChange={handleChange}
            required
          />

          <input
            name="author"
            placeholder="Author"
            className="p-3 border rounded"
            value={form.author}
            onChange={handleChange}
            required
          />

          <input
            name="publicationYear"
            placeholder="Publication Year"
            className="p-3 border rounded"
            value={form.publicationYear}
            onChange={handleChange}
            type="number"
          />

          <input
            name="price"
            placeholder="Price"
            className="p-3 border rounded"
            value={form.price}
            onChange={handleChange}
            type="number"
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            className="p-3 border rounded col-span-2"
            value={form.description}
            onChange={handleChange}
          ></textarea>

          <button className="col-span-2 bg-blue-600 text-white py-3 rounded hover:bg-blue-700">
            Add Book
          </button>
        </form>
      </div>

      {/* Book List */}
      <div className="bg-white shadow p-6 rounded">
        <h2 className="text-xl font-semibold mb-4">Book List</h2>

        {books.length === 0 ? (
          <p>No books available.</p>
        ) : (
          <ul className="space-y-4">
            {books.map((book) => (
              <li key={book._id} className="p-4 bg-gray-50 shadow rounded">

                {editingBookId === book._id ? (
                  /* Edit Form */
                  <form onSubmit={(e) => updateBook(e, book._id)} className="grid grid-cols-2 gap-3">

                    <input
                      name="title"
                      value={editForm.title}
                      onChange={handleEditChange}
                      className="p-2 border rounded"
                    />

                    <input
                      name="author"
                      value={editForm.author}
                      onChange={handleEditChange}
                      className="p-2 border rounded"
                    />

                    <input
                      name="publicationYear"
                      value={editForm.publicationYear}
                      onChange={handleEditChange}
                      className="p-2 border rounded"
                      type="number"
                    />

                    <input
                      name="price"
                      value={editForm.price}
                      onChange={handleEditChange}
                      className="p-2 border rounded"
                      type="number"
                    />

                    <textarea
                      name="description"
                      value={editForm.description}
                      onChange={handleEditChange}
                      className="p-2 border rounded col-span-2"
                    ></textarea>

                    <button className="bg-green-600 text-white py-2 rounded">
                      Save
                    </button>

                    <button
                      type="button"
                      className="bg-gray-400 text-white py-2 rounded"
                      onClick={() => setEditingBookId(null)}
                    >
                      Cancel
                    </button>
                  </form>
                ) : (
                  /* Normal Display */
                  <div>
                    <h3 className="text-lg font-bold">{book.title}</h3>
                    <p>Author: {book.author}</p>
                    <p>Year: {book.publicationYear || "—"}</p>
                    <p>Price: ₹{book.price}</p>
                    <p className="text-gray-700">{book.description}</p>

                    <div className="mt-3 flex gap-2">
                      <button
                        className="px-4 py-2 bg-yellow-500 text-white rounded"
                        onClick={() => startEditing(book)}
                      >
                        Edit
                      </button>

                      <button
                        className="px-4 py-2 bg-red-600 text-white rounded"
                        onClick={() => deleteBook(book._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}

              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default BookManagement;

// import React, { useState } from 'react';

// function BookManagement() {
//   const [books, setBooks] = useState([]);
//   const [newBookTitle, setNewBookTitle] = useState('');
//   const [editingBookId, setEditingBookId] = useState(null);
//   const [editingBookTitle, setEditingBookTitle] = useState('');

//   // Create a new book
//   const addBook = (e) => {
//     e.preventDefault();
//     if (newBookTitle.trim() === '') return;
//     const newBook = {
//       id: Date.now(), // Simple unique ID
//       title: newBookTitle,
//     };
//     setBooks([...books, newBook]);
//     setNewBookTitle('');
//   };

//   // Delete a book
//   const deleteBook = (id) => {
//     setBooks(books.filter((book) => book.id !== id));
//   };

//   // Start editing a book
//   const startEditing = (book) => {
//     setEditingBookId(book.id);
//     setEditingBookTitle(book.title);
//   };

//   // Update a book
//   const updateBook = (e) => {
//     e.preventDefault();
//     if (editingBookTitle.trim() === '') return;
//     setBooks(
//       books.map((book) =>
//         book.id === editingBookId ? { ...book, title: editingBookTitle } : book
//       )
//     );
//     setEditingBookId(null);
//     setEditingBookTitle('');
//   };

//   return (
//     <div className="container mx-auto p-4 max-w-md">
//       <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Book Management</h1>

//       {/* Create Book Form */}
//       <form onSubmit={addBook} className="mb-8 p-4 bg-white shadow-md rounded-lg">
//         <h2 className="text-xl font-semibold mb-4 text-gray-700">Add New Book</h2>
//         <input
//           type="text"
//           value={newBookTitle}
//           onChange={(e) => setNewBookTitle(e.target.value)}
//           placeholder="Book Title"
//           className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
//         />
//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
//         >
//           Add Book
//         </button>
//       </form>

//       {/* Book List */}
//       <div className="bg-white shadow-md rounded-lg p-4">
//         <h2 className="text-xl font-semibold mb-4 text-gray-700">Book List</h2>
//         {books.length === 0 ? (
//           <p className="text-gray-500 text-center">No books added yet.</p>
//         ) : (
//           <ul>
//             {books.map((book) => (
//               <li
//                 key={book.id}
//                 className="flex justify-between items-center bg-gray-50 p-3 rounded-md mb-2 last:mb-0 border border-gray-200"
//               >
//                 {editingBookId === book.id ? (
//                   <form onSubmit={updateBook} className="flex-grow flex items-center">
//                     <input
//                       type="text"
//                       value={editingBookTitle}
//                       onChange={(e) => setEditingBookTitle(e.target.value)}
//                       className="flex-grow p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500 mr-2"
//                     />
//                     <button
//                       type="submit"
//                       className="bg-green-500 text-white py-1 px-3 rounded-md text-sm hover:bg-green-600 transition duration-300"
//                     >
//                       Save
//                     </button>
//                   </form>
//                 ) : (
//                   <>
//                     <span className="text-lg text-gray-700">{book.title}</span>
//                     <div className="flex space-x-2">
//                       <button
//                         onClick={() => startEditing(book)}
//                         className="bg-yellow-500 text-white py-1 px-3 rounded-md text-sm hover:bg-yellow-600 transition duration-300"
//                       >
//                         Edit
//                       </button>
//                       <button
//                         onClick={() => deleteBook(book.id)}
//                         className="bg-red-500 text-white py-1 px-3 rounded-md text-sm hover:bg-red-600 transition duration-300"
//                       >
//                         Delete
//                       </button>
//                     </div>
//                   </>
//                 )}
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>
//     </div>
//   );
// }

// export default BookManagement;