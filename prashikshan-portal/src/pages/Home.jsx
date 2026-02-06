import Navbar from '../components/Navbar';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex flex-col items-center justify-center mt-20 text-center px-4">
        <h2 className="text-5xl font-extrabold text-gray-800 mb-4">
          Welcome to <span className="text-blue-600">Prashikshan</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl">
          An Academia Industry Interface. Bridging the gap between students, 
          faculty, and industry partners for a brighter future.
        </p>
      </div>
    </div>
  );
};

export default Home;