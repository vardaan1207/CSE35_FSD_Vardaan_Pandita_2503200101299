function ProductCard({ product, addToCart, viewProduct }) {
  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <button onClick={() => viewProduct(product.id)}>View</button>{" "}
      <button onClick={() => addToCart(product.id)}>Add to cart</button>
    </div>
  );
}

export default ProductCard;