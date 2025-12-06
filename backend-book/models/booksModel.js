import mongoose from 'mongoose';// Mongoose library and handles the connection, schema design, validation, and database queries.

const bookSchema = new mongoose.Schema({  // schema defines the structure (shape) of documents inside a MongoDB collection(book).
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },

    publicationYear:
        { type: Number },
    price: {
        type: Number,
        required: true
    },
    description: { type: String },
}, { timestamps: true }); // Adds createdAt and updatedAt fields

export default mongoose.model('Book', bookSchema);
// export and  This function converts your schema into a model.and model is a collection handler(CRUD)

// A schema is only a blueprint…
//A model is the actual tool used to talk to the database.

//Converts the model name 'Book' into a collection name → "books"