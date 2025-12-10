import { useState, useEffect } from 'react';
import { getBooks, createBook, updateBook, deleteBook } from '../api/bookApi';

export default function BookPage() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ book_name: '', subject: '', publisher: '' });
  const [editingId, setEditingId] = useState(null);

//   const fetchData = async () => setBooks((await getBooks()).data.data);
const fetchData = async () => {
  try {
    const res = await getBooks(); 
    console.log("res",res)
    setBooks(res.data);           
  } catch (err) {
    console.error('Error fetching books:', err);
  }
};

  useEffect(() => { fetchData(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.book_name || !form.subject || !form.publisher) return alert('Fill all fields');
    if (editingId) await updateBook(editingId, form);
    else await createBook(form);
    setForm({ book_name: '', subject: '', publisher: '' }); setEditingId(null); fetchData();
  };

  const handleEdit = (b) => { setForm({ book_name: b.book_name, subject: b.subject, publisher: b.publisher }); setEditingId(b._id); };
  const handleDelete = async (id) => { if(window.confirm('Are you sure?')){ await deleteBook(id); fetchData(); } };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Books</h1>
      <div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-2">
        <input type="text" name="book_name" value={form.book_name} onChange={handleChange} placeholder="Book Name" className="border p-2"/>
        <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="Subject" className="border p-2"/>
        <input type="text" name="publisher" value={form.publisher} onChange={handleChange} placeholder="Publisher" className="border p-2"/>
        <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-2 col-span-3">{editingId?'Update':'Add'}</button>
      </div>
      <ul>
        {books.map(b => (
          <li key={b._id} className="border p-2 mb-2 flex justify-between items-center">
            {b.book_name} ({b.subject} - {b.publisher})
            <div className="flex gap-2">
              <button onClick={()=>handleEdit(b)} className="bg-green-600 text-white px-2 py-1">Edit</button>
              <button onClick={()=>handleDelete(b._id)} className="bg-red-600 text-white px-2 py-1">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
