
function Footer({ onPanel, onSelectCategory }) {
  return (
    <footer className="footer" id="footer">
      <button
        className="back-to-top"
        onClick={() =>
          window.scrollTo({ top: 0, behavior: "smooth" })
        }
      >
        Back to top ↑
      </button>

      <div className="footer-container">
        <div>
          <h3>Get to Know Us</h3>
          <button onClick={() => onPanel("About Us")}>About Us</button>
          <button onClick={() => onPanel("Careers")}>Careers</button>
          <button onClick={() => onPanel("Contact")}>Contact Us</button>
        </div>

        <div>
          <h3>Shop by Category</h3>
          <button onClick={() => onSelectCategory("Electronics")}>Electronics</button>
          <button onClick={() => onSelectCategory("Fashion")}>Fashion</button>
          <button onClick={() => onSelectCategory("Beauty")}>Beauty</button>
          <button onClick={() => onSelectCategory("Home & Kitchen")}>Home & Kitchen</button>
        </div>

        <div>
          <h3>Help</h3>
          <button onClick={() => onPanel("Your Account")}>Your Account</button>
          <button onClick={() => onPanel("Orders")}>Your Orders</button>
          <button onClick={() => onPanel("Help Centre")}>Help Centre</button>
        </div>
      </div>

      <p>© 2026 Online Shopping Demo. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
