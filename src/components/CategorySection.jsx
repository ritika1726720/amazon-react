
function CategorySection({ onSelectCategory }) {
  const categories = [
    {
      name: "Electronics",
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500",
    },
    {
      name: "Fashion",
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500",
    },
    {
      name: "Home & Kitchen",
      image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=500",
    },
    {
      name: "Beauty",
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
    },
  ];

  return (
    <section className="category-section" id="categories">
      <h2>Shop by Category</h2>

      <div className="category-container">
        {categories.map((category) => (
          <button
            className="category-card"
            key={category.name}
            onClick={() => onSelectCategory(category.name)}
          >
            <h3>{category.name}</h3>
            <img src={category.image} alt={category.name} />
            <span>Explore more →</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default CategorySection;
