import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 font-medium ${isActive ? 'bg-white/15 text-white' : 'text-white/70 hover:text-white'}`;

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
        <Link to="/marketplace" className="font-display text-2xl font-extrabold">
          Coupon<span aria-hidden="true" className="ml-1 inline-block h-2.5 w-2.5 rounded-full bg-marigold" />
        </Link>

        <div className="flex flex-wrap items-center gap-1">
          {user ? (
            <>
              <NavLink to="/marketplace" className={linkClass}>Browse</NavLink>
              <NavLink to="/upload" className={linkClass}>Sell</NavLink>
              <NavLink to="/dashboard/seller" className={linkClass}>My listings</NavLink>
              <NavLink to="/dashboard/buyer" className={linkClass}>My purchases</NavLink>
              <span className="ml-2 hidden text-white/60 sm:inline">Hi, {user.name}</span>
              <button onClick={handleLogout} className="ml-1 rounded-lg border border-white/30 px-3 py-1.5 font-medium hover:bg-white hover:text-ink">
                Log out
              </button>
            </>
          ) : (
            <Link to="/login" className="rounded-lg bg-marigold px-4 py-2 font-bold text-ink">Log in</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;