
import { useState } from "react";

function Hero({ onShopNow }) {
  const slides = [
    {
      title: "Discover Amazing Deals",
      description: "Find your favourite products at great prices.",
      color: "linear-gradient(120deg, #f6a623, #f8d477)",
    },
    {
      title: "Upgrade Your Lifestyle",
      description: "Explore electronics, fashion and more.",
      color: "linear-gradient(120deg, #6c9bcf, #b8d8f0)",
    },
    {
      title: "Everything You Need",
      description: "Shop conveniently from one place.",
      color: "linear-gradient(120deg, #d98ca3, #f5c6d6)",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  const changeSlide = (direction) => {
    setCurrentSlide((current) =>
      (current + direction + slides.length) % slides.length
    );
  };

  const slide = slides[currentSlide];

  return (
    <section id="home" className="hero" style={{ background: slide.color }}>
      <button onClick={() => changeSlide(-1)}>❮</button>

      <div className="hero-content">
        <h1>{slide.title}</h1>
        <p>{slide.description}</p>
        <button className="shop-button" onClick={onShopNow}>
          Shop Now
        </button>
      </div>

      <button onClick={() => changeSlide(1)}>❯</button>
    </section>
  );
}

export default Hero;
