import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <Link to="/marketplace" className="text-xl font-bold text-blue-600">Coupon</Link>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <Link to="/upload" className="text-gray-700 hover:text-blue-600">Sell</Link>
            <Link to="/dashboard/seller" className="text-gray-700 hover:text-blue-600">Seller Dashboard</Link>
            <Link to="/dashboard/buyer" className="text-gray-700 hover:text-blue-600">My Purchases</Link>
            <span className="text-gray-700">Hi, {user.name}</span>
            <button onClick={handleLogout} className="text-red-500 hover:underline">
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;