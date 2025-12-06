// middleware/bookValidator.js


const bookMiddleware = async (req, res, next) => {
  const { title, author, publicationYear,price,description } = req.body;

  // Example of a custom Express-side validation
  if (!title || !author || ! publicationYear || !price || !description) {
    return res.status(400).json({ message: 'All fields are required.' });
  }


  next(); // Pass control to the next middleware or route handler
};

export default bookMiddleware;
