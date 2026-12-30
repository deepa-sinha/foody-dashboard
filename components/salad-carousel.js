"use client";

import { useState } from "react";
import { CaretLeft, CaretRight, Heart, Star } from "@phosphor-icons/react";
import { saladItems } from "@/data/foody-data";

export default function SaladCarousel({ favorites, onToggleFavorite, onAddToCart }) {
  const [startIndex, setStartIndex] = useState(0);

  function handlePrev() {
    setStartIndex((prev) => (prev - 1 + saladItems.length) % saladItems.length);
  }

  function handleNext() {
    setStartIndex((prev) => (prev + 1) % saladItems.length);
  }

  const visibleSalads = [];
  for (let i = 0; i < 4; i += 1) {
    visibleSalads.push(saladItems[(startIndex + i) % saladItems.length]);
  }

  return (
    <section id="menu" className="carousel-section" aria-label="Featured salads">
      <div className="page-container">
        <div className="carousel-shell">
          <button
            type="button"
            className="carousel-arrow carousel-arrow-left"
            aria-label="Previous salads"
            onClick={handlePrev}
          >
            <CaretLeft size={20} weight="bold" />
          </button>

          <div className="salad-row">
            {visibleSalads.map((item) => {
              const isFavorite = favorites.includes(item.id);
              return (
                <article key={item.id} className={`salad-card ${item.cardClass}`}>
                  <div className="salad-image-wrap">
                    <img src={item.image} alt={item.name} className="salad-image" />
                  </div>

                  <div>
                    <h2 className="salad-name">{item.name}</h2>
                    <div className="salad-price-row">
                      <span className="salad-price">${item.price.toFixed(2)}</span>
                      <button
                        type="button"
                        className={`heart-btn ${isFavorite ? "heart-btn-active" : ""}`}
                        aria-label={`Save ${item.name}`}
                        onClick={() => onToggleFavorite(item.id, item.name)}
                      >
                        <Heart size={15} weight={isFavorite ? "fill" : "regular"} />
                      </button>
                    </div>
                  </div>

                  <div className="salad-footer">
                    <button
                      type="button"
                      className="order-pill"
                      onClick={() => onAddToCart(item.name)}
                    >
                      <span>Order Now</span>
                      <CaretRight size={11} weight="bold" />
                    </button>

                    <span className="rating-chip">
                      <Star size={12} weight="fill" />
                      <span>{item.rating}</span>
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="carousel-arrow carousel-arrow-right"
            aria-label="Next salads"
            onClick={handleNext}
          >
            <CaretRight size={20} weight="bold" />
          </button>
        </div>
      </div>
    </section>
  );
}
