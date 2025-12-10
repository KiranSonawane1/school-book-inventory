import { useState, useEffect } from 'react';
import { getBoards } from '../api/boardApi';
import { getMediums } from '../api/mediumApi';
import { getClasses } from '../api/classApi';
import { getAcademicYears } from '../api/academicYearApi';
import { getBookSets, createBookSet, updateBookSet, deleteBookSet } from '../api/bookSetApi';
import BookSelector from '../components/BookSelector';

export default function BookSetPage() {
  const [boards, setBoards] = useState([]);
  const [mediums, setMediums] = useState([]);
  const [classes, setClasses] = useState([]);
  const [years, setYears] = useState([]);
  const [bookSets, setBookSets] = useState([]);

  const [form, setForm] = useState({
    board_id: '',
    medium_id: '',
    class_id: '',
    year_id: '',
    set_name: '',
  });
  const [selectedBooks, setSelectedBooks] = useState([]);
  const [editingId, setEditingId] = useState(null);

  // Filters
  const [filter, setFilter] = useState({
    board_id: '',
    medium_id: '',
    class_id: '',
    year_id: '',
  });

  // Fetch data
  const fetchData = async () => {
    setBoards((await getBoards()).data);
    setMediums((await getMediums()).data);
    setClasses((await getClasses()).data.data);
    setYears((await getAcademicYears()).data.data);
    setBookSets((await getBookSets(filter)).data);
  };

  useEffect(() => {
    fetchData();
  }, [filter]);

  
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  
  const handleFilterChange = (e) => setFilter({ ...filter, [e.target.name]: e.target.value });

  
  const handleSubmit = async () => {
    if (!form.board_id || !form.medium_id || !form.class_id || !form.year_id || !form.set_name) {
      alert('Please fill all fields');
      return;
    }
    if (selectedBooks.length === 0) {
      alert('Please select at least one book');
      return;
    }

    if (editingId) {
      await updateBookSet(editingId, { ...form, books: selectedBooks });
      alert('Book Set updated!');
      setEditingId(null);
    } else {
      await createBookSet({ ...form, books: selectedBooks });
      alert('Book Set created!');
    }

    setForm({ board_id: '', medium_id: '', class_id: '', year_id: '', set_name: '' });
    setSelectedBooks([]);
    fetchData();
  };

  // Edit book set
  const handleEdit = (bs) => {
    setForm({
      board_id: bs.board_id?._id || '',
      medium_id: bs.medium_id?._id || '',
      class_id: bs.class_id?._id || '',
      year_id: bs.year_id?._id || '',
      set_name: bs.set_name,
    });
    setSelectedBooks(bs.books.map(b => ({ book_id: b.book_id._id, quantity: b.quantity })));
    setEditingId(bs._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete book set
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this Book Set?')) {
      await deleteBookSet(id);
      fetchData();
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Book Sets</h1>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-4">
        <select name="board_id" value={filter.board_id} onChange={handleFilterChange} className="border p-2">
          <option value="">All Boards</option>
          {boards.map(b => <option key={b._id} value={b._id}>{b.name}</option>)}
        </select>

        <select name="medium_id" value={filter.medium_id} onChange={handleFilterChange} className="border p-2">
          <option value="">All Mediums</option>
          {mediums?.map(m => <option key={m._id} value={m._id}>{m.name}</option>)}
        </select>

        <select name="class_id" value={filter.class_id} onChange={handleFilterChange} className="border p-2">
          <option value="">All Classes</option>
          {classes?.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>

        <select name="year_id" value={filter.year_id} onChange={handleFilterChange} className="border p-2">
          <option value="">All Years</option>
          {years?.map(y => <option key={y._id} value={y._id}>{y.year}</option>)}
        </select>
      </div>

      {/* Form */}
      <div className="border p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <select name="board_id" value={form.board_id} onChange={handleChange} className="border p-2">
            <option value="">Select Board</option>
            {boards?.map(b => <option key={b._id} value={b._id}>{b.name}</option>)}
          </select>

          <select name="medium_id" value={form.medium_id} onChange={handleChange} className="border p-2">
            <option value="">Select Medium</option>
            {mediums?.map(m => <option key={m._id} value={m._id}>{m.name}</option>)}
          </select>

          <select name="class_id" value={form.class_id} onChange={handleChange} className="border p-2">
            <option value="">Select Class</option>
            {classes?.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>

          <select name="year_id" value={form.year_id} onChange={handleChange} className="border p-2">
            <option value="">Select Academic Year</option>
            {years?.map(y => <option key={y._id} value={y._id}>{y.year}</option>)}
          </select>

          <input
            type="text"
            name="set_name"
            value={form.set_name}
            onChange={handleChange}
            placeholder="Set Name"
            className="border p-2 col-span-2"
          />
        </div>

        <BookSelector selectedBooks={selectedBooks} setSelectedBooks={setSelectedBooks} />

        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-4 py-2 mt-4"
        >
          {editingId ? 'Update Book Set' : 'Save Book Set'}
        </button>
      </div>

      {/* List of Book Sets */}
      <div>
        <h2 className="text-xl font-semibold mb-2">All Book Sets</h2>
        <ul>
          {/* {bookSets?.map(bs => (
            <li key={bs._id} className="border p-2 mb-2 flex justify-between items-center">
              <div>
                <p className="font-medium">{bs.set_name}</p>
                <p className="text-sm text-gray-500">
                  Board: {bs?.board_id?.name}, Medium: {bs.medium_id?.name}, Class: {bs.class_id?.name}, Year: {bs.year_id?.year}
                </p>
                <p className="text-sm text-gray-500">
                  Books: {bs.books.map(b => `${b.book_id.book_name} (${b.quantity})`).join(', ')}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(bs)}
                  className="bg-green-600 text-white px-2 py-1"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(bs._id)}
                  className="bg-red-600 text-white px-2 py-1"
                >
                  Delete
                </button>
              </div>
            </li>
          ))} */}
          {bookSets?.map(bs => (
  <li key={bs._id} className="border p-2 mb-2 flex justify-between items-center">
    <div>
      <p className="font-medium">{bs.set_name}</p>
      <p className="text-sm text-gray-500">
        Board: {bs.board_id?.name || 'N/A'}, Medium: {bs.medium_id?.name || 'N/A'}, 
        Class: {bs.class_id?.name || 'N/A'}, Year: {bs.year_id?.year || 'N/A'}
      </p>
      <p className="text-sm text-gray-500">
        Books: {(bs.books || []).map(b => `${b.book_id?.book_name || 'N/A'} (${b.quantity || 0})`).join(', ')}
      </p>
    </div>
    <div className="flex gap-2">
      <button onClick={() => handleEdit(bs)} className="bg-green-600 text-white px-2 py-1">
        Edit
      </button>
      <button onClick={() => handleDelete(bs._id)} className="bg-red-600 text-white px-2 py-1">
        Delete
      </button>
    </div>
  </li>
))}

        </ul>
      </div>
    </div>
  );
}
