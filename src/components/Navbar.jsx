
function Navbar({ onSelectCategory }) {
  const links = [
    { name: "All", category: "All" },
    { name: "Fresh", category: "Beauty" },
    { name: "Best Sellers", category: "All" },
    { name: "Mobiles", category: "Electronics" },
    { name: "Today's Deals", category: "All", target: "deals" },
    { name: "Customer Service", target: "footer" },
    { name: "Fashion", category: "Fashion" },
    { name: "Electronics", category: "Electronics" },
    { name: "Home & Kitchen", category: "Home & Kitchen" },
  ];

  return (
    <nav className="navbar">
      {links.map((link) => (
        <button
          key={link.name}
          onClick={() => {
            if (link.target) {
              document.getElementById(link.target)?.scrollIntoView({
                behavior: "smooth",
              });
            } else {
              onSelectCategory(link.category);
            }
          }}
        >
          {link.name === "All" ? "☰ All" : link.name}
        </button>
      ))}
    </nav>
  );
}

export default Navbar;
