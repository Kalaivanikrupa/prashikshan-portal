import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="flex justify-between items-center p-6 bg-white shadow-md">
      <h1 className="text-2xl font-bold text-blue-600">Prashikshan</h1>
      <div className="space-x-4">
        <button 
          onClick={() => navigate('/login')}
          className="px-4 py-2 text-blue-600 font-semibold hover:text-blue-800"
        >
          Login
        </button>
        <button 
          onClick={() => navigate('/signup')}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 shadow-md"
        >
          Sign Up
        </button>
      </div>
    </nav>
  );
};

export default Navbar;