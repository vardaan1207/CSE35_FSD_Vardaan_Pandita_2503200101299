import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard.jsx";
import SearchBar from "./components/SearchBar.jsx";
import Cart from "./components/Cart.jsx";
import ProductDetails from "./components/ProductDetails.jsx";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [summary, setSummary] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch(`/api/products/search?q=${encodeURIComponent(search)}`)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((error) => console.log(error));
  }, [search]);

  async function loadCart() {
    const cartRes = await fetch("/api/cart");
    setCart(await cartRes.json());

    const summaryRes = await fetch("/api/cart/summary");
    setSummary(await summaryRes.json());
  }

  useEffect(() => {
    loadCart();
  }, []);

  async function changeCart(url, method, body) {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!res.ok) {
      const data = await res.json();
      alert(data.message);
    }

    loadCart();
  }

  async function viewProduct(id) {
    const res = await fetch(`/api/products/${id}`);
    if (res.ok) setSelected(await res.json());
  }

  const addToCart = (productId) => changeCart("/api/cart", "POST", { productId });
  const updateItem = (id, quantity) => changeCart(`/api/cart/${id}`, "PUT", { quantity });
  const removeItem = (id) => changeCart(`/api/cart/${id}`, "DELETE");
  const clearCart = () => changeCart("/api/cart", "DELETE");

  return (
    <div>
      <h1>Shopping Cart</h1>
      <SearchBar search={search} setSearch={setSearch} />
      <div className="layout">
        <div className="grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              viewProduct={viewProduct}
            />
          ))}
        </div>
        <Cart
          cart={cart}
          summary={summary}
          updateItem={updateItem}
          removeItem={removeItem}
          clearCart={clearCart}
        />
      </div>
      {selected && (
        <ProductDetails product={selected} close={() => setSelected(null)} />
      )}
    </div>
  );
}

export default App;