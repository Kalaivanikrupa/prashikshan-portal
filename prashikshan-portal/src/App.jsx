import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Signup from './pages/Signup';
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
// Dummy Faculty and Industry pages (keela code tharen)
import FacultyDashboard from './pages/FacultyDashboard';
import IndustryDashboard from './pages/IndustryDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/faculty-dashboard" element={<FacultyDashboard />} />
        <Route path="/industry-dashboard" element={<IndustryDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;