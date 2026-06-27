import { ArrowRight, Heart, Store } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Loading from '../components/Loading.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { useAppContext } from '../context/AppContext.jsx';

export default function Home() {
  const { products, productsStatus, favorites, fetchProducts } = useAppContext();
  const featuredProducts = products.slice(0, 3);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <section className="page-shell home-page">
      <div className="hero">
        <div className="hero__content">
          <span className="eyebrow">Домашнее задание 12</span>
          <h1>React Market</h1>
          <p>
            Прототип каталога товаров с маршрутизацией, сетевыми запросами и
            избранным на Context API.
          </p>

          <div className="hero__actions">
            <Link className="button button--primary" to="/list">
              <Store size={18} aria-hidden="true" />
              Каталог
            </Link>
            <Link className="button button--secondary" to="/about">
              О проекте
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="hero__panel">
          <div>
            <span className="panel-label">Товаров загружено</span>
            <strong>{products.length}</strong>
          </div>
          <div>
            <span className="panel-label">В избранном</span>
            <strong>
              <Heart size={26} aria-hidden="true" />
              {favorites.length}
            </strong>
          </div>
        </div>
      </div>

      <section className="section-block" aria-labelledby="featured-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Витрина</span>
            <h2 id="featured-title">Популярные позиции</h2>
          </div>
          <Link className="text-link" to="/list">
            Все товары
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

        {productsStatus === 'loading' && featuredProducts.length === 0 ? (
          <Loading label="Загрузка витрины" />
        ) : (
          <div className="products-grid products-grid--compact">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </section>
  );
}
