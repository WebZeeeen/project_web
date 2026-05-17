import { Link } from 'react-router-dom';
import productionLineImage from '../assets/production-line.svg';
import assemblyShopImage from '../assets/assembly-shop.svg';
import qualityControlImage from '../assets/quality-control.svg';

export function LandingPage() {
  return (
    <main className="landing">
      <section className="hero">
        <p className="tag">Саранск · ВКМ-Сталь</p>
        <h1>Учет деталей для производственных и складских процессов</h1>
        <p>
          ВКМ-Сталь занимается выпуском и обработкой комплектующих для железнодорожного и промышленного
          машиностроения. Система помогает контролировать остатки, категории и движение деталей: буксы,
          подшипники, крепеж и другие позиции номенклатуры.
        </p>
        <p>
          Производственная цепочка предприятия включает подготовку заготовок, механообработку, сборку узлов,
          обязательный контроль качества и отгрузку на склады клиентов. Текущий веб-интерфейс позволяет
          связать складской контур с фактической загрузкой цехов и заранее видеть риск дефицита критичных деталей.
        </p>
        <div className="hero-actions">
          <Link to="/login" className="btn-primary">
            Войти
          </Link>
          <Link to="/register" className="btn-outline">
            Зарегистрироваться
          </Link>
        </div>
      </section>

      <section className="cards">
        <article className="card">
          <h3>Точный учет</h3>
          <p>Данные по количеству деталей обновляются в реальном времени для сотрудников склада и цехов.</p>
        </article>
        <article className="card">
          <h3>Роли и безопасность</h3>
          <p>Разделение доступа между сотрудниками и администраторами с авторизацией через JWT.</p>
        </article>
        <article className="card">
          <h3>Отчеты по складу</h3>
          <p>Фильтрация остатков по категориям и количеству для оперативного контроля запасов.</p>
        </article>
      </section>

      <section className="production-flow panel">
        <h2>Производственный цикл ВКМ-Сталь</h2>
        <div className="flow-grid">
          <article className="flow-step">
            <span>01</span>
            <h3>Подготовка металла и литье</h3>
            <p>Формирование заготовок, первичная термообработка и маркировка партий по технологическим картам.</p>
          </article>
          <article className="flow-step">
            <span>02</span>
            <h3>Механическая обработка</h3>
            <p>Токарные и фрезерные операции для достижения точных допусков по геометрии деталей.</p>
          </article>
          <article className="flow-step">
            <span>03</span>
            <h3>Сборка узлов</h3>
            <p>Комплектация буксовых и подшипниковых узлов с контролем соответствия номенклатуры.</p>
          </article>
          <article className="flow-step">
            <span>04</span>
            <h3>Контроль качества и склад</h3>
            <p>Финальная проверка, приемка ОТК и отражение доступных остатков в учетной системе.</p>
          </article>
        </div>
      </section>

      <section className="gallery-grid">
        <article className="gallery-card">
          <img src={productionLineImage} alt="Линия производственного участка" />
          <div>
            <h3>Производственная линия</h3>
            <p>Мониторинг загрузки участка и контроль текущего статуса партий деталей.</p>
          </div>
        </article>
        <article className="gallery-card">
          <img src={assemblyShopImage} alt="Сборочный цех" />
          <div>
            <h3>Сборочный цех</h3>
            <p>Синхронизация сборки узлов с фактическим наличием компонентов на складе.</p>
          </div>
        </article>
        <article className="gallery-card">
          <img src={qualityControlImage} alt="Зона контроля качества" />
          <div>
            <h3>Контроль качества</h3>
            <p>Отслеживание критичных позиций после ОТК для предотвращения задержек отгрузки.</p>
          </div>
        </article>
      </section>
    </main>
  );
}
