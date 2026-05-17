import { useEffect, useState } from 'react';
import { apiRequest } from '../api';
import { useAuth } from '../auth';
import type { Category, Part } from '../types';

export function PartsPage() {
  const { auth } = useAuth();
  const [parts, setParts] = useState<Part[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [error, setError] = useState('');

  async function loadData() {
    if (!auth) {
      return;
    }

    try {
      setError('');
      const categoriesData = await apiRequest<Category[]>('/api/categories', {}, auth.token);
      const query = new URLSearchParams();
      if (search) {
        query.set('search', search);
      }
      if (categoryId) {
        query.set('categoryId', categoryId);
      }

      const partsData = await apiRequest<Part[]>(`/api/parts${query.size ? `?${query.toString()}` : ''}`, {}, auth.token);
      setCategories(categoriesData);
      setParts(partsData);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  useEffect(() => {
    void loadData();
  }, [auth]);

  async function updateQuantity(partId: number, quantity: number) {
    if (!auth) {
      return;
    }

    await apiRequest<void>(
      `/api/parts/${partId}/quantity`,
      {
        method: 'PATCH',
        body: JSON.stringify({ quantity })
      },
      auth.token
    );
    await loadData();
  }

  return (
    <main className="page">
      <div className="panel">
        <h2>Список деталей</h2>
        <div className="toolbar">
          <input placeholder="Поиск" value={search} onChange={(e) => setSearch(e.target.value)} />
          <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            <option value="">Все категории</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <button className="btn-primary" onClick={() => void loadData()} type="button">
            Применить
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        <table>
          <thead>
            <tr>
              <th>Название</th>
              <th>Категория</th>
              <th>Количество</th>
              <th>Описание</th>
              <th>Изменить остаток</th>
            </tr>
          </thead>
          <tbody>
            {parts.map((part) => (
              <tr key={part.id}>
                <td>{part.name}</td>
                <td>{part.categoryName}</td>
                <td>{part.quantity}</td>
                <td>{part.description || '—'}</td>
                <td>
                  <button
                    className="btn-outline"
                    type="button"
                    onClick={() => {
                      const value = prompt('Новое количество:', String(part.quantity));
                      if (value === null) {
                        return;
                      }

                      const next = Number(value);
                      if (Number.isNaN(next) || next < 0) {
                        return;
                      }

                      void updateQuantity(part.id, next);
                    }}
                  >
                    Изменить
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
