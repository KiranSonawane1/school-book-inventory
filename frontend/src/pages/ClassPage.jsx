import { useState, useEffect } from 'react';
import { getClasses, createClass, updateClass, deleteClass } from '../api/classApi';

export default function ClassPage() {
  const [classes, setClasses] = useState([]);
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState(null);

//   const fetchData = async () => setClasses((await getClasses()).data);
const fetchData = async () => {
  const res = await getClasses();
  console.log("GET /classes Response:", res.data.data);  

  setClasses(res.data.data); 
};
  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async () => {
    if (!name) return alert('Enter class name');
    if (editingId) await updateClass(editingId, { name });
    else await createClass({ name });
    setName(''); setEditingId(null); fetchData();
  };

  const handleEdit = (c) => { setName(c.name); setEditingId(c._id); };
  const handleDelete = async (id) => { if(window.confirm('Are you sure?')){ await deleteClass(id); fetchData(); } };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Classes</h1>
      <div className="mb-4 flex gap-2">
        <input type="text" value={name} onChange={e=>setName(e.target.value)} placeholder="Class Name" className="border p-2"/>
        <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-2">{editingId?'Update':'Add'}</button>
      </div>
      <ul>
        {classes.map(c => (
          <li key={c._id} className="border p-2 mb-2 flex justify-between items-center">
            {c.name}
            <div className="flex gap-2">
              <button onClick={()=>handleEdit(c)} className="bg-green-600 text-white px-2 py-1">Edit</button>
              <button onClick={()=>handleDelete(c._id)} className="bg-red-600 text-white px-2 py-1">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
