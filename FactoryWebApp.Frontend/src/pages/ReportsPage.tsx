import { useEffect, useState } from 'react';
import { apiRequest } from '../api';
import { useAuth } from '../auth';
import type { Category, WarehouseReportItem, WarehouseSummary } from '../types';

export function ReportsPage() {
  const { auth } = useAuth();
  const [report, setReport] = useState<WarehouseReportItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [summary, setSummary] = useState<WarehouseSummary | null>(null);
  const [categoryId, setCategoryId] = useState('');
  const [minQuantity, setMinQuantity] = useState('');

  async function loadData() {
    if (!auth) {
      return;
    }

    const query = new URLSearchParams();
    if (categoryId) {
      query.set('categoryId', categoryId);
    }
    if (minQuantity) {
      query.set('minQuantity', minQuantity);
    }

    const [categoriesData, reportData] = await Promise.all([
      apiRequest<Category[]>('/api/categories', {}, auth.token),
      apiRequest<WarehouseReportItem[]>(`/api/reports/stock${query.size ? `?${query.toString()}` : ''}`, {}, auth.token)
    ]);

    setCategories(categoriesData);
    setReport(reportData);

    if (auth.role === 'Admin') {
      const summaryData = await apiRequest<WarehouseSummary>('/api/warehouse/summary', {}, auth.token);
      setSummary(summaryData);
    }
  }

  useEffect(() => {
    void loadData();
  }, [auth]);

  const categoryTotals = report.reduce<Record<string, number>>((acc, item) => {
    acc[item.categoryName] = (acc[item.categoryName] ?? 0) + item.quantity;
    return acc;
  }, {});

  const categoryChartItems = Object.entries(categoryTotals)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  const maxCategoryValue = categoryChartItems.length ? categoryChartItems[0].value : 0;

  const statusTotals = report.reduce<Record<string, number>>((acc, item) => {
    acc[item.status] = (acc[item.status] ?? 0) + 1;
    return acc;
  }, {});

  const statusChartItems = Object.entries(statusTotals).map(([name, value]) => ({ name, value }));
  const totalStatusCount = statusChartItems.reduce((sum, item) => sum + item.value, 0);

  const statusPalette = ['#e3143e', '#0058a2', '#7bb0dd'];
  const donutGradient = statusChartItems
    .reduce<{ offset: number; segments: string[] }>(
      (acc, item, index) => {
        const percent = totalStatusCount ? (item.value / totalStatusCount) * 100 : 0;
        const nextOffset = acc.offset + percent;
        acc.segments.push(`${statusPalette[index % statusPalette.length]} ${acc.offset}% ${nextOffset}%`);
        return { offset: nextOffset, segments: acc.segments };
      },
      { offset: 0, segments: [] }
    )
    .segments;

  return (
    <main className="page">
      <section className="panel">
        <h2>Отчет по наличию деталей</h2>
        <div className="toolbar">
          <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            <option value="">Все категории</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <input
            type="number"
            min={0}
            placeholder="Мин. количество"
            value={minQuantity}
            onChange={(e) => setMinQuantity(e.target.value)}
          />
          <button className="btn-primary" type="button" onClick={() => void loadData()}>
            Применить фильтр
          </button>
        </div>

        {summary && (
          <div className="summary-grid">
            <div className="summary-card">
              <span>Типов деталей</span>
              <strong>{summary.totalPartsTypes}</strong>
            </div>
            <div className="summary-card">
              <span>Всего единиц</span>
              <strong>{summary.totalUnits}</strong>
            </div>
            <div className="summary-card">
              <span>Категорий</span>
              <strong>{summary.totalCategories}</strong>
            </div>
            <div className="summary-card">
              <span>Низкий запас</span>
              <strong>{summary.lowStockCount}</strong>
            </div>
          </div>
        )}

        <div className="charts-grid">
          <article className="chart-card">
            <h3>Остатки по категориям</h3>
            <div className="bar-chart">
              {categoryChartItems.map((item) => (
                <div key={item.name} className="bar-row">
                  <span>{item.name}</span>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{ width: `${maxCategoryValue ? (item.value / maxCategoryValue) * 100 : 0}%` }}
                    />
                  </div>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </article>

          <article className="chart-card">
            <h3>Распределение статусов</h3>
            <div className="donut-wrap">
              <div
                className="donut-chart"
                style={{
                  background: donutGradient.length
                    ? `conic-gradient(${donutGradient.join(', ')})`
                    : '#dbe4ef'
                }}
              >
                <div className="donut-center">{totalStatusCount}</div>
              </div>
              <div className="donut-legend">
                {statusChartItems.map((item, index) => (
                  <div key={item.name} className="legend-row">
                    <i style={{ backgroundColor: statusPalette[index % statusPalette.length] }} />
                    <span>{item.name}</span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>

        <table>
          <thead>
            <tr>
              <th>Деталь</th>
              <th>Категория</th>
              <th>Количество</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            {report.map((item) => (
              <tr key={item.partId}>
                <td>{item.partName}</td>
                <td>{item.categoryName}</td>
                <td>{item.quantity}</td>
                <td>{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
