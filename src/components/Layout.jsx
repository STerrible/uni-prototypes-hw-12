import { Heart, Home, Info, Store } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';

const navItems = [
  { to: '/', label: 'Главная', icon: Home, end: true },
  { to: '/list', label: 'Каталог', icon: Store },
  { to: '/about', label: 'О проекте', icon: Info },
];

export default function Layout() {
  const { favorites } = useAppContext();

  return (
    <div className="app">
      <header className="site-header">
        <NavLink className="brand" to="/" aria-label="React Market">
          <span className="brand-mark">RM</span>
          <span>React Market</span>
        </NavLink>

        <nav className="nav" aria-label="Основная навигация">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
            >
              <Icon size={18} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="favorites-chip" aria-label={`В избранном ${favorites.length}`}>
          <Heart size={18} aria-hidden="true" />
          <span>{favorites.length}</span>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <span>React Router</span>
        <span>Context API</span>
        <span>Fetch API</span>
      </footer>
    </div>
  );
}
