import { FormEvent, useEffect, useState } from 'react';
import { apiRequest } from '../api';
import { useAuth } from '../auth';
import type { Category, Part } from '../types';

const emptyPart = {
  name: '',
  description: '',
  quantity: 0,
  categoryId: 0
};

export function ManagePartsPage() {
  const { auth } = useAuth();
  const [parts, setParts] = useState<Part[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState(emptyPart);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState('');

  async function loadData() {
    if (!auth) {
      return;
    }

    const [partsData, categoriesData] = await Promise.all([
      apiRequest<Part[]>('/api/parts', {}, auth.token),
      apiRequest<Category[]>('/api/categories', {}, auth.token)
    ]);

    setParts(partsData);
    setCategories(categoriesData);
    if (!form.categoryId && categoriesData.length) {
      setForm((prev) => ({ ...prev, categoryId: categoriesData[0].id }));
    }
  }

  useEffect(() => {
    void loadData();
  }, [auth]);

  function resetForm() {
    setForm((prev) => ({ ...emptyPart, categoryId: categories[0]?.id ?? prev.categoryId }));
    setEditingId(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!auth) {
      return;
    }

    try {
      setError('');
      if (editingId) {
        await apiRequest<void>(
          `/api/parts/${editingId}`,
          {
            method: 'PUT',
            body: JSON.stringify(form)
          },
          auth.token
        );
      } else {
        await apiRequest<Part>(
          '/api/parts',
          {
            method: 'POST',
            body: JSON.stringify(form)
          },
          auth.token
        );
      }
      resetForm();
      await loadData();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function deletePart(id: number) {
    if (!auth) {
      return;
    }

    await apiRequest<void>(`/api/parts/${id}`, { method: 'DELETE' }, auth.token);
    await loadData();
  }

  return (
    <main className="page two-cols">
      <section className="panel">
        <h2>{editingId ? 'Редактировать деталь' : 'Добавить деталь'}</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <input
            placeholder="Название"
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            required
          />
          <input
            placeholder="Описание"
            value={form.description}
            onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
          />
          <input
            type="number"
            min={0}
            placeholder="Количество"
            value={form.quantity}
            onChange={(e) => setForm((prev) => ({ ...prev, quantity: Number(e.target.value) }))}
            required
          />
          <select
            value={form.categoryId}
            onChange={(e) => setForm((prev) => ({ ...prev, categoryId: Number(e.target.value) }))}
            required
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          {error && <p className="error">{error}</p>}
          <div className="row">
            <button className="btn-primary" type="submit">
              {editingId ? 'Сохранить' : 'Добавить'}
            </button>
            <button className="btn-outline" type="button" onClick={resetForm}>
              Сбросить
            </button>
          </div>
        </form>
      </section>

      <section className="panel">
        <h2>Управление деталями</h2>
        <table>
          <thead>
            <tr>
              <th>Название</th>
              <th>Категория</th>
              <th>Количество</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {parts.map((part) => (
              <tr key={part.id}>
                <td>{part.name}</td>
                <td>{part.categoryName}</td>
                <td>{part.quantity}</td>
                <td className="row">
                  <button
                    className="btn-outline"
                    type="button"
                    onClick={() => {
                      setEditingId(part.id);
                      setForm({
                        name: part.name,
                        description: part.description || '',
                        quantity: part.quantity,
                        categoryId: part.categoryId
                      });
                    }}
                  >
                    Редактировать
                  </button>
                  <button className="btn-danger" type="button" onClick={() => void deletePart(part.id)}>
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
