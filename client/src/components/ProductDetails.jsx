function ProductDetails({ product, close }) {
  return (
    <div className="overlay">
      <div className="details">
        <img src={product.thumbnail} alt={product.title} />
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p>Rating: {product.rating}</p>
        <p>Price: ${product.price}</p>
        <button onClick={close}>Close</button>
      </div>
    </div>
  );
}

export default ProductDetails;