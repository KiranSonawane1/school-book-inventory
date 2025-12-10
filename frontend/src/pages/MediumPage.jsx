import { useState, useEffect } from 'react';
import { getMediums, createMedium, updateMedium, deleteMedium } from '../api/mediumApi';

export default function MediumPage() {
  const [mediums, setMediums] = useState([]);
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState(null);

  const fetchData = async () => setMediums((await getMediums()).data);

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async () => {
    if (!name) return alert('Enter medium name');
    if (editingId) await updateMedium(editingId, { name });
    else await createMedium({ name });
    setName('');
    setEditingId(null);
    fetchData();
  };

  const handleEdit = (m) => { setName(m.name); setEditingId(m._id); };
  const handleDelete = async (id) => { if(window.confirm('Are you sure?')){ await deleteMedium(id); fetchData(); } };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Mediums</h1>
      <div className="mb-4 flex gap-2">
        <input type="text" value={name} onChange={e=>setName(e.target.value)} placeholder="Medium Name" className="border p-2"/>
        <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-2">{editingId?'Update':'Add'}</button>
      </div>
      <ul>
        {mediums.map(m => (
          <li key={m._id} className="border p-2 mb-2 flex justify-between items-center">
            {m.name}
            <div className="flex gap-2">
              <button onClick={()=>handleEdit(m)} className="bg-green-600 text-white px-2 py-1">Edit</button>
              <button onClick={()=>handleDelete(m._id)} className="bg-red-600 text-white px-2 py-1">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
