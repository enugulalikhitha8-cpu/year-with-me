import { Link, useNavigate } from 'react-router-dom';
import { LogOut, BookHeart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { TinyHeart } from './Decorations.jsx';

export function Navbar({ variant = 'auto' }) {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#FFF8F5]/82 border-b border-[#F4C9D4]/75">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        <Link
          to={isAuthenticated ? '/dashboard' : '/'}
          className="inline-flex items-center gap-2.5 group text-decoration-none min-w-0"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FBE5EA] border border-[#F4C9D4] shadow-sm transition-transform duration-300 group-hover:scale-105 shrink-0">
            <TinyHeart className="w-4 h-4" color="#651D32" />
          </span>
          <span className="font-script text-[1.85rem] sm:text-[2.1rem] leading-none text-[#651D32] tracking-wide truncate pt-1">
            A Year With Me
          </span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-3 shrink-0" aria-label="Main navigation">
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium text-[#651D32] hover:bg-[#FBE5EA] transition-colors"
              >
                <BookHeart className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">My Year</span>
              </Link>
              <span className="hidden md:inline-block h-4 w-px bg-[#F4C9D4]" aria-hidden="true" />
              <span className="hidden md:inline-block text-sm font-serif italic text-[#842D49] max-w-[140px] truncate">
                {user?.name}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium text-[#651D32] border border-[#B77A8C]/55 bg-[#FFFCFA]/85 hover:bg-[#FBE5EA] hover:border-[#842D49] transition-all cursor-pointer min-h-[40px]"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Log out</span>
              </button>
            </>
          ) : variant === 'landing' ? (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-full text-sm font-medium text-[#651D32] hover:bg-[#FBE5EA] transition-colors min-h-[40px] inline-flex items-center"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 sm:px-5 py-2 rounded-full text-sm font-medium text-[#FFF8F5] bg-[#651D32] hover:bg-[#842D49] transition-all shadow-sm min-h-[40px] inline-flex items-center"
              >
                Create Account
              </Link>
            </>
          ) : (
            <Link
              to="/"
              className="px-4 py-2 rounded-full text-sm font-medium text-[#842D49] hover:text-[#651D32] hover:bg-[#FBE5EA] transition-colors min-h-[40px] inline-flex items-center"
            >
              ← Home
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
