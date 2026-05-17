import { useEffect, useState } from 'react';
import { apiRequest } from '../api';
import { useAuth } from '../auth';
import type { User, UserRole } from '../types';

export function UsersPage() {
  const { auth } = useAuth();
  const [users, setUsers] = useState<User[]>([]);

  async function loadUsers() {
    if (!auth) {
      return;
    }

    const data = await apiRequest<User[]>('/api/users', {}, auth.token);
    setUsers(data);
  }

  useEffect(() => {
    void loadUsers();
  }, [auth]);

  async function updateRole(id: number, role: UserRole) {
    if (!auth) {
      return;
    }

    await apiRequest<void>(
      `/api/users/${id}/role`,
      {
        method: 'PUT',
        body: JSON.stringify({ role })
      },
      auth.token
    );
    await loadUsers();
  }

  async function deleteUser(id: number) {
    if (!auth) {
      return;
    }

    await apiRequest<void>(`/api/users/${id}`, { method: 'DELETE' }, auth.token);
    await loadUsers();
  }

  return (
    <main className="page">
      <section className="panel">
        <h2>Управление пользователями</h2>
        <table>
          <thead>
            <tr>
              <th>Логин</th>
              <th>Роль</th>
              <th>Дата создания</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.userName}</td>
                <td>{user.role}</td>
                <td>{new Date(user.createdAt).toLocaleString('ru-RU')}</td>
                <td className="row">
                  <button
                    className="btn-outline"
                    type="button"
                    onClick={() => void updateRole(user.id, user.role === 'Admin' ? 'Employee' : 'Admin')}
                  >
                    Сменить роль
                  </button>
                  <button className="btn-danger" type="button" onClick={() => void deleteUser(user.id)}>
                    Удалить
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
