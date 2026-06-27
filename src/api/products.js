export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'https://dummyjson.com'
).replace(/\/$/, '');

async function request(path) {
  const response = await fetch(`${API_BASE_URL}${path}`);

  if (!response.ok) {
    throw new Error(`Ошибка API: ${response.status}`);
  }

  return response.json();
}

function getCollection(payload) {
  if (Array.isArray(payload)) {
    return payload;
  }

  return payload.products || payload.items || payload.data || [];
}

export function normalizeProduct(item) {
  return {
    id: item.id,
    title: item.title || item.name || 'Без названия',
    description: item.description || item.shortDescription || 'Описание пока не добавлено.',
    category: item.category || item.type || 'Каталог',
    price: Number(item.price || 0),
    rating: Number(item.rating || 0),
    brand: item.brand || item.meta || 'React Market',
    stock: Number(item.stock || 0),
    thumbnail: item.thumbnail || item.image || item.images?.[0] || '',
    images: item.images || [item.thumbnail || item.image].filter(Boolean),
  };
}

export async function loadProducts() {
  const payload = await request('/products?limit=12');
  return getCollection(payload).map(normalizeProduct);
}

export async function loadProduct(id) {
  const payload = await request(`/products/${id}`);
  return normalizeProduct(payload);
}
