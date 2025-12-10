import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import BoardPage from './pages/BoardPage';
import MediumPage from './pages/MediumPage';
import ClassPage from './pages/ClassPage';
import AcademicYearPage from './pages/AcademicYearPage';
import BookPage from './pages/BookPage';
import BookSetPage from './pages/BookSetPage';

function App() {
  return (
    <div>
      <Navbar />
      <div className="p-4">
        <Routes>
          <Route path="/boards" element={<BoardPage />} />
          <Route path="/mediums" element={<MediumPage />} />
          <Route path="/classes" element={<ClassPage />} />
          <Route path="/years" element={<AcademicYearPage />} />
          <Route path="/books" element={<BookPage />} />
          <Route path="/book-sets" element={<BookSetPage />} />
          <Route path="*" element={<div>Page Not Found</div>} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
