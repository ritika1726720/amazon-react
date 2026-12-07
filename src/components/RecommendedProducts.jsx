
function RecommendedProducts({
  products,
  onAddToCart,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <section className="recommended-section" id="recommended">
      <h2>Recommended for You</h2>

      <div className="filter-bar">
        <button onClick={() => onSelectCategory("All")}>
          All Products
        </button>
        <span>Showing: {selectedCategory}</span>
      </div>

      <div className="recommended-container">
        {products.length === 0 ? (
          <p>No products found. Try another search.</p>
        ) : (
          products.map((product) => (
            <div className="recommended-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>₹{product.price.toLocaleString("en-IN")}</p>
              <button onClick={() => onAddToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default RecommendedProducts;
