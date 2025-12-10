import { useState, useEffect } from 'react';
import { getBooks } from '../api/bookApi';

export default function BookSelector({ selectedBooks, setSelectedBooks }) {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      const res = await getBooks();
      setBooks(res.data);
    };
    fetchBooks();
  }, []);

  const handleSelect = (book, quantity) => {
    const exists = selectedBooks.find(b => b.book_id === book._id);
    if (exists) {
      setSelectedBooks(
        selectedBooks.map(b => b.book_id === book._id ? { ...b, quantity } : b)
      );
    } else {
      setSelectedBooks([...selectedBooks, { book_id: book._id, quantity }]);
    }
  };

  const handleRemove = (bookId) => {
    setSelectedBooks(selectedBooks.filter(b => b.book_id !== bookId));
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Select Books</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {books.map((book) => {
          const selected = selectedBooks.find(b => b.book_id === book._id)?.quantity || 0;
          return (
            <div key={book._id} className="border p-2 flex justify-between items-center">
              <div>
                <p className="font-medium">{book.book_name}</p>
                <p className="text-sm text-gray-500">{book.subject}</p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="0"
                  value={selected}
                  onChange={(e) => handleSelect(book, Number(e.target.value))}
                  className="border w-16 p-1"
                />
                {selected > 0 && (
                  <button
                    onClick={() => handleRemove(book._id)}
                    className="text-red-600 font-bold"
                  >
                    X
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
