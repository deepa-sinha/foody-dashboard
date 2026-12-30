"use client";

import { BowlFood, Pizza, Leaf } from "@phosphor-icons/react";
import { categoryItems } from "@/data/foody-data";

function renderCategoryIcon(iconName) {
  if (iconName === "pizza") {
    return <Pizza size={26} weight="fill" />;
  }
  if (iconName === "leaf") {
    return <Leaf size={26} weight="fill" />;
  }
  return <BowlFood size={26} weight="fill" />;
}

export default function CategoriesSection({ onAddToCart }) {
  return (
    <section className="categories-section" aria-label="Featured promos and categories">
      <div className="page-container">
        <div className="categories-layout">
          <div className="promo-collage">
            <article className="burger-poster">
              <img
                src="/images/tasty-burger.jpg"
                alt="Hands holding a fresh gourmet cheeseburger"
                className="burger-poster-image"
              />
              <div className="burger-poster-copy">
                <span className="poster-tag">TASTY</span>
                <span className="poster-tag">BURGER</span>
                <button
                  type="button"
                  className="poster-sub"
                  onClick={() => onAddToCart("Tasty Burger")}
                >
                  NEW
                </button>
              </div>
            </article>

            <div className="collage-stack">
              <article className="mini-poster">
                <img
                  src="/images/waffle-dessert.jpg"
                  alt="Belgian waffle topped with ice cream and berries"
                  className="mini-poster-image"
                />
              </article>

              <article className="mini-poster">
                <img
                  src="/images/crispy-bites.jpg"
                  alt="Golden crispy fried bites served with sauce"
                  className="mini-poster-image"
                />
                <button
                  type="button"
                  className="mini-poster-badge"
                  onClick={() => onAddToCart("Crispy Bites")}
                >
                  ORDER NOW
                </button>
              </article>
            </div>
          </div>

          <div className="categories-panel">
            <h2 className="section-heading">Our Categories</h2>

            <div className="category-list">
              {categoryItems.map((category) => (
                <article key={category.id} className="category-item">
                  <span className={`category-icon-circle ${category.colorClass}`}>
                    {renderCategoryIcon(category.iconName)}
                  </span>
                  <div>
                    <h3 className="category-title">{category.title}</h3>
                    <p className="category-desc">{category.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
