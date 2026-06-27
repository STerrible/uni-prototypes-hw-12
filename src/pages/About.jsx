import { CheckCircle2 } from 'lucide-react';
import { API_BASE_URL } from '../api/products.js';

const items = [
  'React Router подключен, основные маршруты настроены.',
  'Каталог и карточка товара получают данные через API.',
  'Ошибки запросов и состояние загрузки отображаются в интерфейсе.',
  'Context API хранит каталог, кэш деталей и список избранного.',
];

export default function About() {
  return (
    <section className="page-shell">
      <div className="page-title">
        <span className="eyebrow">О нас</span>
        <h1>О проекте</h1>
        <p>
          Учебный интернет-магазин для проверки маршрутизации, работы с сетью и
          управления состоянием в React.
        </p>
      </div>

      <div className="about-layout">
        <section className="about-panel" aria-labelledby="stack-title">
          <h2 id="stack-title">Стек</h2>
          <dl>
            <div>
              <dt>React</dt>
              <dd>Компоненты, состояние и хуки</dd>
            </div>
            <div>
              <dt>React Router</dt>
              <dd>Маршруты и активная навигация</dd>
            </div>
            <div>
              <dt>Context API</dt>
              <dd>Каталог, детали и избранное</dd>
            </div>
            <div>
              <dt>API</dt>
              <dd>{API_BASE_URL}</dd>
            </div>
          </dl>
        </section>

        <section className="about-panel about-panel--accent" aria-labelledby="check-title">
          <h2 id="check-title">Чек-лист</h2>
          <ul className="check-list">
            {items.map((item) => (
              <li key={item}>
                <CheckCircle2 size={20} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
