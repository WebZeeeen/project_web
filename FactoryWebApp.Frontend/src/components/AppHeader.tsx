import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../auth';

export function AppHeader() {
  const { auth, logout } = useAuth();

  return (
    <header className="app-header">
      <Link to="/" className="brand">
        ВКМ-Сталь
      </Link>

      <nav className="menu">
        {auth ? (
          <>
            <NavLink to="/app">Детали</NavLink>
            <NavLink to="/reports">Отчеты</NavLink>
            {auth.role === 'Admin' && <NavLink to="/manage">Управление деталями</NavLink>}
            {auth.role === 'Admin' && <NavLink to="/manage/categories">Категории</NavLink>}
            {auth.role === 'Admin' && <NavLink to="/users">Пользователи</NavLink>}
            <span>{auth.userName} ({auth.role})</span>
            <button onClick={logout} className="link-btn" type="button">
              Выйти
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Войти</NavLink>
            <NavLink to="/register">Регистрация</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
