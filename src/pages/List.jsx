import { RefreshCcw } from 'lucide-react';
import { useEffect } from 'react';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Loading from '../components/Loading.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { useAppContext } from '../context/AppContext.jsx';

export default function List() {
  const { products, productsStatus, productsError, fetchProducts } = useAppContext();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <section className="page-shell">
      <div className="page-title">
        <span className="eyebrow">Список сущностей</span>
        <h1>Каталог товаров</h1>
        <p>Карточки загружаются из API и сохраняются в глобальном состоянии.</p>
      </div>

      {productsStatus === 'loading' && products.length === 0 ? (
        <Loading label="Загрузка каталога" />
      ) : null}

      {productsStatus === 'error' && products.length === 0 ? (
        <ErrorMessage message={productsError} onRetry={() => fetchProducts({ force: true })} />
      ) : null}

      {productsStatus === 'error' && products.length > 0 ? (
        <div className="inline-status">
          <span>{productsError}</span>
          <button className="icon-button" type="button" onClick={() => fetchProducts({ force: true })}>
            <RefreshCcw size={17} aria-hidden="true" />
            <span className="sr-only">Обновить каталог</span>
          </button>
        </div>
      ) : null}

      {products.length > 0 ? (
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
