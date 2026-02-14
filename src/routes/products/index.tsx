import { component$ } from "@qwik.dev/core";
import { routeLoader$, type DocumentHead } from "@qwik.dev/router";

interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  thumbnail: string;
  rating: number;
}

interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

// Real API call to DummyJSON
const fetchProducts = async (): Promise<ProductsResponse> => {
  const response = await fetch("https://dummyjson.com/products?limit=10");

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  return response.json();
};

// Route loader - data fetched on server, serialized and sent to client
export const useProducts = routeLoader$(async () => {
  const startTime = Date.now();
  const data = await fetchProducts();
  const fetchTime = Date.now() - startTime;

  return {
    products: data.products,
    total: data.total,
    fetchTime,
    timestamp: new Date().toISOString(),
  };
});

export default component$(() => {
  const productsData = useProducts();

  return (
    <div class="products-page">
      <h1>Products ({productsData.value.total} total)</h1>
      <p class="meta">
        Data fetched in {productsData.value.fetchTime}ms at{" "}
        {new Date(productsData.value.timestamp).toLocaleTimeString()} from{" "}
        <code>dummyjson.com</code>
      </p>
      <p class="hint">
        Navigate using the Link component - notice instant page transitions with
        resumability!
      </p>

      <div class="products-grid">
        {productsData.value.products.map((product) => (
          <div key={product.id} class="product-card">
            <img src={product.thumbnail} alt={product.title} loading="lazy" />
            <h3>{product.title}</h3>
            <p class="category">{product.category}</p>
            <div class="product-footer">
              <p class="price">${product.price}</p>
              <p class="rating">⭐ {product.rating}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

export const head: DocumentHead = {
  title: "Products | Qwik SPA Demo",
  meta: [
    {
      name: "description",
      content: "Products page with real API data fetching from dummyjson.com",
    },
  ],
};
