
function Deals({ products, onAddToCart }) {
  return (
    <section className="deals-section" id="deals">
      <h2>Today's Deals</h2>

      <div className="deals-container">
        {products.map((product) => (
          <div className="deal-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>Special Deal</p>
            <strong>₹{product.price.toLocaleString("en-IN")}</strong>
            <button onClick={() => onAddToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Deals;
