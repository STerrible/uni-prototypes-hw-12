import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { loadProduct, loadProducts } from '../api/products.js';

const AppContext = createContext(null);
const FAVORITES_STORAGE_KEY = 'react-market-favorites';

function readFavorites() {
  try {
    const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function AppProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [productsStatus, setProductsStatus] = useState('idle');
  const [productsError, setProductsError] = useState('');
  const [detailsById, setDetailsById] = useState({});
  const [detailsStatusById, setDetailsStatusById] = useState({});
  const [detailsErrorById, setDetailsErrorById] = useState({});
  const [favorites, setFavorites] = useState(readFavorites);
  const productsRequestRef = useRef(null);
  const detailsRequestRef = useRef({});

  useEffect(() => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const fetchProducts = useCallback(
    async ({ force = false } = {}) => {
      if (!force && (productsStatus === 'success' || productsStatus === 'loading')) {
        return;
      }

      if (!force && productsRequestRef.current) {
        return productsRequestRef.current;
      }

      setProductsStatus('loading');
      setProductsError('');

      productsRequestRef.current = (async () => {
        const items = await loadProducts();
        setProducts(items);
        setDetailsById((current) => {
          const next = { ...current };

          items.forEach((item) => {
            const id = String(item.id);
            next[id] = { ...item, ...next[id], hasDetails: Boolean(next[id]?.hasDetails) };
          });

          return next;
        });
        setProductsStatus('success');
      })();

      try {
        await productsRequestRef.current;
      } catch (error) {
        setProductsStatus('error');
        setProductsError(error.message || 'Не удалось загрузить каталог.');
      } finally {
        productsRequestRef.current = null;
      }
    },
    [productsStatus],
  );

  const fetchProductById = useCallback(
    async (id, { force = false } = {}) => {
      const key = String(id);

      if (!force && detailsById[key]?.hasDetails) {
        return detailsById[key];
      }

      if (!force && detailsStatusById[key] === 'loading') {
        return null;
      }

      if (!force && detailsRequestRef.current[key]) {
        return detailsRequestRef.current[key];
      }

      setDetailsStatusById((current) => ({ ...current, [key]: 'loading' }));
      setDetailsErrorById((current) => ({ ...current, [key]: '' }));

      detailsRequestRef.current[key] = (async () => {
        const product = await loadProduct(id);
        const productWithDetails = { ...product, hasDetails: true };

        setDetailsById((current) => ({ ...current, [key]: productWithDetails }));
        setProducts((current) => {
          const exists = current.some((item) => String(item.id) === key);

          if (!exists) {
            return [...current, productWithDetails];
          }

          return current.map((item) => (String(item.id) === key ? productWithDetails : item));
        });
        setDetailsStatusById((current) => ({ ...current, [key]: 'success' }));
        return productWithDetails;
      })();

      try {
        return await detailsRequestRef.current[key];
      } catch (error) {
        setDetailsStatusById((current) => ({ ...current, [key]: 'error' }));
        setDetailsErrorById((current) => ({
          ...current,
          [key]: error.message || 'Не удалось загрузить товар.',
        }));
        return null;
      } finally {
        delete detailsRequestRef.current[key];
      }
    },
    [detailsById, detailsStatusById],
  );

  const getProductById = useCallback(
    (id) => {
      const key = String(id);
      return detailsById[key] || products.find((item) => String(item.id) === key) || null;
    },
    [detailsById, products],
  );

  const isFavorite = useCallback(
    (id) => favorites.some((item) => String(item.id) === String(id)),
    [favorites],
  );

  const addFavorite = useCallback((product) => {
    setFavorites((current) => {
      if (!product || current.some((item) => String(item.id) === String(product.id))) {
        return current;
      }

      return [...current, product];
    });
  }, []);

  const removeFavorite = useCallback((id) => {
    setFavorites((current) => current.filter((item) => String(item.id) !== String(id)));
  }, []);

  const value = useMemo(
    () => ({
      products,
      productsStatus,
      productsError,
      detailsById,
      detailsStatusById,
      detailsErrorById,
      favorites,
      fetchProducts,
      fetchProductById,
      getProductById,
      addFavorite,
      removeFavorite,
      isFavorite,
    }),
    [
      products,
      productsStatus,
      productsError,
      detailsById,
      detailsStatusById,
      detailsErrorById,
      favorites,
      fetchProducts,
      fetchProductById,
      getProductById,
      addFavorite,
      removeFavorite,
      isFavorite,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useAppContext должен использоваться внутри AppProvider');
  }

  return context;
}
