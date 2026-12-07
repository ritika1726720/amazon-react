
function Header({ cartCount, onCartClick, onSearch, onPanel }) {
  return (
    <header className="header">
      <a href="#home" className="logo">amazon</a>

      <button
        className="header-location"
        onClick={() => onPanel("Delivery Location")}
      >
        <small>Deliver to</small>
        <strong>📍 Select location</strong>
      </button>

      <form
        className="search-bar"
        onSubmit={(event) => {
          event.preventDefault();
          document.getElementById("recommended")?.scrollIntoView({
            behavior: "smooth",
          });
        }}
      >
        <input
          type="text"
          placeholder="Search products..."
          onChange={(event) => onSearch(event.target.value)}
        />
        <button type="submit">🔍</button>
      </form>

      <button onClick={() => onPanel("Language")}>🌐 EN</button>

      <button onClick={() => onPanel("Account")}>
        <small>Hello, sign in</small>
        <strong>Account</strong>
      </button>

      <button onClick={() => onPanel("Orders")}>
        <small>Returns</small>
        <strong>& Orders</strong>
      </button>

      <button className="cart-button" onClick={onCartClick}>
        🛒 Cart <span className="cart-count">{cartCount}</span>
      </button>
    </header>
  );
}

export default Header;
