import BookSet from "../models/BookSet.js";
import BookSetItem from "../models/BookSetItem.js";

// Create Book Set
export const createBookSet = async (req, res) => {
  try {
    const { board_id, medium_id, class_id, year_id, set_name, books } = req.body;

    // 1️⃣ Create BookSet
    const bookSet = await BookSet.create({
      board_id,
      medium_id,
      class_id,
      year_id,
      set_name
    });

    // 2️⃣ Create BookSetItems
    const bookItems = books.map(b => ({
      book_set_id: bookSet._id,
      book_id: b.book_id,
      quantity: b.quantity || 1
    }));

    await BookSetItem.insertMany(bookItems);

    res.status(201).json({
      message: "Book Set Created Successfully",
      bookSet
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error", error });
  }
};

// Get All Book Sets (with optional filters)
// export const getBookSets = async (req, res) => {
//   try {
//     const filters = {};
//     const { board_id, medium_id, class_id, year_id } = req.query;

//     if (board_id) filters.board_id = board_id;
//     if (medium_id) filters.medium_id = medium_id;
//     if (class_id) filters.class_id = class_id;
//     if (year_id) filters.year_id = year_id;

//     const bookSets = await BookSet.find(filters)
//       .populate("board_id")
//       .populate("medium_id")
//       .populate("class_id")
//       .populate("year_id");

//     res.status(200).json(bookSets);

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server Error", error });
//   }
// };
export const getBookSets = async (req, res) => {
  try {
    const filters = {};
    const { board_id, medium_id, class_id, year_id } = req.query;

    if (board_id) filters.board_id = board_id;
    if (medium_id) filters.medium_id = medium_id;
    if (class_id) filters.class_id = class_id;
    if (year_id) filters.year_id = year_id;

    const bookSets = await BookSet.find(filters)
      .populate("board_id")
      .populate("medium_id")
      .populate("class_id")
      .populate("year_id");

    
    const result = [];

    for (const set of bookSets) {
      const items = await BookSetItem.find({ book_set_id: set._id })
        .populate("book_id"); 

      result.push({
        ...set.toObject(),
        books: items  
      });
    }

    res.status(200).json(result);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error", error });
  }
};



// Update Book Set
export const updateBookSet = async (req, res) => {
  try {
    const { id } = req.params;
    const { board_id, medium_id, class_id, year_id, set_name, books } = req.body;

    // Update BookSet
    const bookSet = await BookSet.findByIdAndUpdate(
      id,
      { board_id, medium_id, class_id, year_id, set_name },
      { new: true }
    );

    // If books provided, update BookSetItems
    if (books && books.length > 0) {
      // Remove old items
      await BookSetItem.deleteMany({ book_set_id: id });

      // Insert new items
      const bookItems = books.map(b => ({
        book_set_id: id,
        book_id: b.book_id,
        quantity: b.quantity || 1
      }));

      await BookSetItem.insertMany(bookItems);
    }

    res.status(200).json({ message: "Book Set Updated", bookSet });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error", error });
  }
};

// Delete Book Set
export const deleteBookSet = async (req, res) => {
  try {
    const { id } = req.params;

    // Delete BookSetItems
    await BookSetItem.deleteMany({ book_set_id: id });

    // Delete BookSet
    await BookSet.findByIdAndDelete(id);

    res.status(200).json({ message: "Book Set Deleted" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error", error });
  }
};
