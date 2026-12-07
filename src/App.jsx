
import { useMemo, useState } from "react";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategorySection from "./components/CategorySection";
import Deals from "./components/Deals";
import RecommendedProducts from "./components/RecommendedProducts";
import Footer from "./components/Footer";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 1499,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 2499,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
  },
  {
    id: 3,
    name: "Digital Camera",
    price: 5999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500",
  },
  {
    id: 4,
    name: "Sports Shoes",
    price: 1999,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
  },
  {
    id: 5,
    name: "Casual Jacket",
    price: 1799,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
  },
  {
    id: 6,
    name: "Modern Chair",
    price: 3299,
    category: "Home & Kitchen",
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=500",
  },
  {
    id: 7,
    name: "Table Lamp",
    price: 899,
    category: "Home & Kitchen",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
  },
  {
    id: 8,
    name: "Beauty Skincare Set",
    price: 699,
    category: "Beauty",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500",
  },
];

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activePanel, setActivePanel] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, search]);

  const addToCart = (product) => {
    setCart((previousCart) => {
      const existing = previousCart.find((item) => item.id === product.id);

      if (existing) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  };

  const changeQuantity = (id, amount) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const selectCategory = (category) => {
    setSelectedCategory(category);
    setSearch("");

    setTimeout(() => {
      document.getElementById("recommended")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 50);
  };

  const openPanel = (panel) => {
    setActivePanel(panel);
  };

  return (
    <>
      <Header
        cartCount={cartCount}
        onCartClick={() => openPanel("cart")}
        onSearch={setSearch}
        onPanel={openPanel}
      />

      <Navbar onSelectCategory={selectCategory} />

      <Hero onShopNow={() => selectCategory("All")} />

      <CategorySection onSelectCategory={selectCategory} />

      <Deals products={products.slice(0, 4)} onAddToCart={addToCart} />

      <RecommendedProducts
        products={filteredProducts}
        onAddToCart={addToCart}
        selectedCategory={selectedCategory}
        onSelectCategory={selectCategory}
      />

      <Footer onPanel={openPanel} onSelectCategory={selectCategory} />

      {activePanel && (
        <div className="panel-overlay" onClick={() => setActivePanel("")}>
          <div
            className="side-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="panel-heading">
              <h2>
                {activePanel === "cart" ? "Your Shopping Cart" : activePanel}
              </h2>
              <button onClick={() => setActivePanel("")}>✕</button>
            </div>

            {activePanel === "cart" ? (
              <>
                {cart.length === 0 ? (
                  <p>Your cart is empty. Start shopping!</p>
                ) : (
                  <>
                    {cart.map((item) => (
                      <div className="cart-item" key={item.id}>
                        <img src={item.image} alt={item.name} />

                        <div className="cart-item-info">
                          <h3>{item.name}</h3>
                          <p>₹{item.price.toLocaleString("en-IN")}</p>

                          <div className="quantity-controls">
                            <button onClick={() => changeQuantity(item.id, -1)}>
                              −
                            </button>
                            <span>{item.quantity}</span>
                            <button onClick={() => changeQuantity(item.id, 1)}>
                              +
                            </button>
                          </div>

                          <button
                            className="remove-button"
                            onClick={() => removeFromCart(item.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}

                    <h3 className="cart-total">
                      Total: ₹{cartTotal.toLocaleString("en-IN")}
                    </h3>
                    <p className="demo-note">
                      This is a frontend shopping demo. Checkout is not connected.
                    </p>
                  </>
                )}
              </>
            ) : activePanel === "Language" ? (
              <div className="panel-options">
                <button onClick={() => setActivePanel("")}>English</button>
                <button onClick={() => setActivePanel("")}>हिन्दी</button>
              </div>
            ) : activePanel === "Delivery Location" ? (
              <div>
                <p>Choose your delivery location.</p>
                <input placeholder="Enter city or PIN code" />
                <button onClick={() => setActivePanel("")}>Save location</button>
              </div>
            ) : activePanel === "Account" ? (
              <div>
                <p>Welcome to your shopping account!</p>
                <p>This is a frontend demo. Account login is not connected.</p>
              </div>
            ) : activePanel === "Orders" ? (
              <p>Your orders will appear here after checkout is implemented.</p>
            ) : (
              <p>Explore more shopping options here.</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default App;
