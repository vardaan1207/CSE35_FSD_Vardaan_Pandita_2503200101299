import express from "express";

const app = express();
const PORT = 5000;

app.use(express.json());

let products = [];
let cart = [];

async function getProducts() {
  const response = await fetch("https://dummyjson.com/products?limit=0");
  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }
  const data = await response.json();
  products = data.products;
}

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/search", (req, res) => {
  const text = String(req.query.q || "").toLowerCase();

  const result = products.filter((product) => {
    const details = product.title + " " + product.description + " " + product.category;
    return details.toLowerCase().includes(text);
  });

  res.json(result);
});

app.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

app.post("/cart", (req, res) => {
  const { productId, quantity = 1 } = req.body || {};
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  if (!Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({ message: "Invalid quantity" });
  }

  const item = cart.find((c) => c.id === productId);
  const total = item ? item.quantity + quantity : quantity;

  if (total > product.stock) {
    return res.status(400).json({ message: "Not enough stock" });
  }

  if (item) {
    item.quantity = total;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      discountPercentage: product.discountPercentage,
      thumbnail: product.thumbnail,
      stock: product.stock,
      quantity: quantity,
    });
  }

  res.status(201).json(cart);
});

app.get("/cart", (req, res) => {
  res.json(cart);
});

app.get("/cart/summary", (req, res) => {
  let totalQuantity = 0;
  let subtotal = 0;
  let discount = 0;

  for (const item of cart) {
    const amount = item.price * item.quantity;
    totalQuantity += item.quantity;
    subtotal += amount;
    discount += (amount * item.discountPercentage) / 100;
  }

  res.json({
    uniqueItems: cart.length,
    totalQuantity,
    subtotal: Number(subtotal.toFixed(2)),
    discount: Number(discount.toFixed(2)),
    total: Number((subtotal - discount).toFixed(2)),
  });
});

app.put("/cart/:id", (req, res) => {
  const item = cart.find((c) => c.id === Number(req.params.id));
  const quantity = req.body?.quantity;

  if (!item) {
    return res.status(404).json({ message: "Item not found in cart" });
  }

  if (!Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({ message: "Invalid quantity" });
  }

  if (quantity > item.stock) {
    return res.status(400).json({ message: "Not enough stock" });
  }

  item.quantity = quantity;
  res.json(cart);
});

app.delete("/cart/:id", (req, res) => {
  const id = Number(req.params.id);
  const exists = cart.some((c) => c.id === id);

  if (!exists) {
    return res.status(404).json({ message: "Item not found in cart" });
  }

  cart = cart.filter((c) => c.id !== id);
  res.json(cart);
});

app.delete("/cart", (req, res) => {
  cart = [];
  res.json(cart);
});

getProducts()
  .then(() => {
    app.listen(PORT, () => {
      console.log("Server running on port " + PORT);
    });
  })
  .catch((error) => {
    console.log(error.message);
    process.exit(1);
  });