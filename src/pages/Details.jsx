import {
  ArrowLeft,
  BadgeDollarSign,
  Box,
  Heart,
  PackageCheck,
  Star,
  Tag,
} from 'lucide-react';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Loading from '../components/Loading.jsx';
import { useAppContext } from '../context/AppContext.jsx';

export default function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    detailsErrorById,
    detailsStatusById,
    fetchProductById,
    getProductById,
    addFavorite,
    removeFavorite,
    isFavorite,
  } = useAppContext();

  const product = getProductById(id);
  const status = detailsStatusById[String(id)] || 'idle';
  const error = detailsErrorById[String(id)];
  const favorite = product ? isFavorite(product.id) : false;

  useEffect(() => {
    fetchProductById(id);
  }, [fetchProductById, id]);

  if (!product && status === 'loading') {
    return (
      <section className="page-shell">
        <Loading label="Загрузка товара" />
      </section>
    );
  }

  if (!product && status === 'error') {
    return (
      <section className="page-shell">
        <ErrorMessage message={error} onRetry={() => fetchProductById(id, { force: true })} />
      </section>
    );
  }

  if (!product) {
    return (
      <section className="page-shell">
        <Loading label="Подготовка карточки" />
      </section>
    );
  }

  return (
    <section className="page-shell details-page">
      <button className="button button--ghost details-back" type="button" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} aria-hidden="true" />
        Назад
      </button>

      {status === 'loading' ? <Loading label="Обновление деталей" /> : null}
      {status === 'error' ? (
        <ErrorMessage message={error} onRetry={() => fetchProductById(id, { force: true })} />
      ) : null}

      <article className="details">
        <div className="details__media">
          <img src={product.images?.[0] || product.thumbnail} alt={product.title} />
        </div>

        <div className="details__content">
          <span className="eyebrow">{product.brand}</span>
          <h1>{product.title}</h1>

          <div className="details__meta" aria-label="Метаинформация товара">
            <span>
              <Tag size={17} aria-hidden="true" />
              {product.category}
            </span>
            <span>
              <Star size={17} aria-hidden="true" />
              {product.rating.toFixed(1)}
            </span>
            <span>
              <Box size={17} aria-hidden="true" />
              {product.stock} шт.
            </span>
          </div>

          <p>{product.description}</p>

          <div className="details__summary">
            <span>
              <BadgeDollarSign size={22} aria-hidden="true" />
              {product.price.toFixed(2)}
            </span>
            <span>
              <PackageCheck size={22} aria-hidden="true" />
              ID {product.id}
            </span>
          </div>

          <button
            className={`button ${favorite ? 'button--secondary' : 'button--primary'}`}
            type="button"
            onClick={() => (favorite ? removeFavorite(product.id) : addFavorite(product))}
          >
            <Heart size={18} fill={favorite ? 'currentColor' : 'none'} aria-hidden="true" />
            {favorite ? 'В избранном' : 'Добавить в избранное'}
          </button>
        </div>
      </article>
    </section>
  );
}
