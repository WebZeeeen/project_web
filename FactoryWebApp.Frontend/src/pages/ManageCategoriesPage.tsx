import { FormEvent, useEffect, useState } from 'react';
import { apiRequest } from '../api';
import { useAuth } from '../auth';
import type { Category } from '../types';

const emptyCategory = {
  name: '',
  description: ''
};

export function ManageCategoriesPage() {
  const { auth } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState(emptyCategory);
  const [editingId, setEditingId] = useState<number | null>(null);

  async function loadCategories() {
    if (!auth) {
      return;
    }

    const data = await apiRequest<Category[]>('/api/categories', {}, auth.token);
    setCategories(data);
  }

  useEffect(() => {
    void loadCategories();
  }, [auth]);

  function resetForm() {
    setForm(emptyCategory);
    setEditingId(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!auth) {
      return;
    }

    if (editingId) {
      await apiRequest<void>(
        `/api/categories/${editingId}`,
        {
          method: 'PUT',
          body: JSON.stringify(form)
        },
        auth.token
      );
    } else {
      await apiRequest<Category>(
        '/api/categories',
        {
          method: 'POST',
          body: JSON.stringify(form)
        },
        auth.token
      );
    }

    resetForm();
    await loadCategories();
  }

  async function deleteCategory(id: number) {
    if (!auth) {
      return;
    }

    await apiRequest<void>(`/api/categories/${id}`, { method: 'DELETE' }, auth.token);
    await loadCategories();
  }

  return (
    <main className="page two-cols">
      <section className="panel">
        <h2>{editingId ? 'Редактировать категорию' : 'Добавить категорию'}</h2>
        <form className="form-grid" onSubmit={handleSubmit}>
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
        <h2>Управление категориями</h2>
        <table>
          <thead>
            <tr>
              <th>Название</th>
              <th>Описание</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.id}>
                <td>{category.name}</td>
                <td>{category.description || '—'}</td>
                <td className="row">
                  <button
                    className="btn-outline"
                    type="button"
                    onClick={() => {
                      setEditingId(category.id);
                      setForm({
                        name: category.name,
                        description: category.description || ''
                      });
                    }}
                  >
                    Редактировать
                  </button>
                  <button className="btn-danger" type="button" onClick={() => void deleteCategory(category.id)}>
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
