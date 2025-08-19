import { Link, NavLink, Outlet } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';

export default function MainLayout() {
  const user = useAuthStore((s) => s.user);
  const signout = useAuthStore((s) => s.signout);

  return (
    <div className="app">
      <header className="topbar">
        <Link to="/" className="brand">WanderLog</Link>
        <nav className="nav">
          <NavLink to="/blog">Blog</NavLink>
          <NavLink to="/itineraries">Itineraries</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <div className="auth">
          {user ? (
            <>
              <NavLink to="/profile">{user.name}</NavLink>
              <button className="btn" onClick={signout}>Sign out</button>
            </>
          ) : (
            <>
              <NavLink to="/signin">Sign in</NavLink>
              <NavLink className="btn primary" to="/signup">Sign up</NavLink>
            </>
          )}
        </div>
      </header>
      <main className="content">
        <Outlet />
      </main>
      <footer className="footer">© {new Date().getFullYear()} WanderLog</footer>
    </div>
  );
}

