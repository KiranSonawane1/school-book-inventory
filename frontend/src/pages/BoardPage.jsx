import { useState, useEffect } from 'react';
import { getBoards, createBoard, updateBoard, deleteBoard } from '../api/boardApi';

export default function BoardPage() {
  const [boards, setBoards] = useState([]);
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState(null);

  const fetchData = async () => {
    const res = await getBoards();
    setBoards(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async () => {
    if (!name) return alert('Enter board name');
    if (editingId) {
      await updateBoard(editingId, { name });
      setEditingId(null);
    } else {
      await createBoard({ name });
    }
    setName('');
    fetchData();
  };

  const handleEdit = (board) => {
    setName(board.name);
    setEditingId(board._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      await deleteBoard(id);
      fetchData();
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Boards</h1>
      <div className="mb-4 flex gap-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Board Name"
          className="border p-2"
        />
        <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-2">
          {editingId ? 'Update' : 'Add'}
        </button>
      </div>

      <ul>
        {boards.map(b => (
          <li key={b._id} className="border p-2 mb-2 flex justify-between items-center">
            {b.name}
            <div className="flex gap-2">
              <button onClick={() => handleEdit(b)} className="bg-green-600 text-white px-2 py-1">Edit</button>
              <button onClick={() => handleDelete(b._id)} className="bg-red-600 text-white px-2 py-1">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
