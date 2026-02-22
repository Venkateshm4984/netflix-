import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ searchQuery, setSearchQuery, onSearch }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <nav className="bg-netflix-black bg-opacity-90 fixed top-0 w-full z-50 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-8">
          <h1 className="text-netflix-red text-2xl md:text-3xl font-bold cursor-pointer">
            NETFLIX
          </h1>
          
          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="hidden md:block">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search movies..."
              className="bg-netflix-dark text-white px-4 py-2 rounded-md border border-gray-600 focus:outline-none focus:border-netflix-red w-64"
            />
          </form>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="bg-netflix-red text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors font-semibold"
        >
          Logout
        </button>
      </div>

      {/* Mobile Search */}
      <form onSubmit={handleSearchSubmit} className="md:hidden mt-4">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search movies..."
          className="bg-netflix-dark text-white px-4 py-2 rounded-md border border-gray-600 focus:outline-none focus:border-netflix-red w-full"
        />
      </form>
    </nav>
  );
};

export default Navbar;
