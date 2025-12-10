import Book from "../models/Book.js";

export const createBook = async (req, res) => {
  try {
    const { book_name, subject, publisher } = req.body;
    const book = await Book.create({ book_name, subject, publisher });
    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { book_name, subject, publisher } = req.body;
    const book = await Book.findByIdAndUpdate(id, { book_name, subject, publisher }, { new: true });
    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    await Book.findByIdAndDelete(id);
    res.status(200).json({ message: "Book Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};
