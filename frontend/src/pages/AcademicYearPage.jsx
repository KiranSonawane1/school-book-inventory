import { useState, useEffect } from 'react';
import { getAcademicYears, createAcademicYear, updateAcademicYear, deleteAcademicYear } from '../api/academicYearApi';

export default function AcademicYearPage() {
  const [years, setYears] = useState([]);
  const [year, setYear] = useState('');
  const [editingId, setEditingId] = useState(null);

  const fetchData = async () => setYears((await getAcademicYears()).data.data);
  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async () => {
    if (!year) return alert('Enter year');
    if (editingId) await updateAcademicYear(editingId, { year });
    else await createAcademicYear({ year });
    setYear(''); setEditingId(null); fetchData();
  };

  const handleEdit = (y) => { setYear(y.year); setEditingId(y._id); };
  const handleDelete = async (id) => { if(window.confirm('Are you sure?')){ await deleteAcademicYear(id); fetchData(); } };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Academic Years</h1>
      <div className="mb-4 flex gap-2">
        <input type="text" value={year} onChange={e=>setYear(e.target.value)} placeholder="Academic Year" className="border p-2"/>
        <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-2">{editingId?'Update':'Add'}</button>
      </div>
      <ul>
        {years.map(y => (
          <li key={y._id} className="border p-2 mb-2 flex justify-between items-center">
            {y.year}
            <div className="flex gap-2">
              <button onClick={()=>handleEdit(y)} className="bg-green-600 text-white px-2 py-1">Edit</button>
              <button onClick={()=>handleDelete(y._id)} className="bg-red-600 text-white px-2 py-1">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
