import { ArrowRight, BadgeDollarSign, Star, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link className="product-card__media" to={`/list/${product.id}`}>
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </Link>

      <div className="product-card__body">
        <div className="meta-row">
          <span>
            <Tag size={15} aria-hidden="true" />
            {product.category}
          </span>
          <span>
            <Star size={15} aria-hidden="true" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <h3>{product.title}</h3>
        <p>{product.description}</p>

        <div className="product-card__footer">
          <span className="price">
            <BadgeDollarSign size={18} aria-hidden="true" />
            {product.price.toFixed(2)}
          </span>
          <Link className="text-link" to={`/list/${product.id}`}>
            Подробнее
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
