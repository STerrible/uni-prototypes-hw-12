import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="page-shell not-found">
      <span className="eyebrow">404</span>
      <h1>Страница не найдена</h1>
      <Link className="button button--primary" to="/">
        <ArrowLeft size={18} aria-hidden="true" />
        Главная
      </Link>
    </section>
  );
}
