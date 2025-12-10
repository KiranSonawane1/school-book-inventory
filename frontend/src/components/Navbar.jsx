import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    isActive ? 'text-white bg-blue-600 px-3 py-2 rounded' : 'text-blue-600 px-3 py-2';

  return (
    <nav className="bg-gray-100 p-4 flex gap-2 flex-wrap">
      <NavLink to="/boards" className={linkClass}>Boards</NavLink>
      <NavLink to="/mediums" className={linkClass}>Mediums</NavLink>
      <NavLink to="/classes" className={linkClass}>Classes</NavLink>
      <NavLink to="/years" className={linkClass}>Academic Years</NavLink>
      <NavLink to="/books" className={linkClass}>Books</NavLink>
      <NavLink to="/book-sets" className={linkClass}>Book Sets</NavLink>
    </nav>
  );
}
