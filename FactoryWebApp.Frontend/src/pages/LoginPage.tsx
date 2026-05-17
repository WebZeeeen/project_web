import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest } from '../api';
import { useAuth } from '../auth';
import type { AuthResponse } from '../types';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    try {
      const response = await apiRequest<AuthResponse>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ userName, password })
      });
      login(response);
      navigate('/app');
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <main className="auth-page">
      <form className="panel auth-form" onSubmit={handleSubmit}>
        <h2>Вход в систему</h2>
        <input placeholder="Логин" value={userName} onChange={(e) => setUserName(e.target.value)} required />
        <input
          placeholder="Пароль"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p className="error">{error}</p>}
        <button className="btn-primary" type="submit">
          Войти
        </button>
        <p>
          Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
        </p>
      </form>
    </main>
  );
}
