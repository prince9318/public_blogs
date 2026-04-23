import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-xl font-extrabold tracking-tight text-indigo-600">
          Public Blogs
        </Link>
        <nav className="flex items-center gap-2 text-sm font-medium">
          <NavLink
            to="/"
            className="rounded-md px-3 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-indigo-600"
          >
            Home
          </NavLink>
          {user ? (
            <>
              <NavLink
                to="/dashboard"
                className="rounded-md px-3 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-indigo-600"
              >
                Dashboard
              </NavLink>
              <button
                type="button"
                onClick={logout}
                className="rounded-md bg-slate-900 px-3 py-2 text-white transition hover:bg-slate-700"
              >
                Logout
              </button>
              <span className="hidden rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 md:inline">
                {user.name}
              </span>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className="rounded-md px-3 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-indigo-600"
              >
                Login
              </NavLink>
              <NavLink
                to="/signup"
                className="rounded-md bg-indigo-600 px-3 py-2 text-white transition hover:bg-indigo-500"
              >
                Signup
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
