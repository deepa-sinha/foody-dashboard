"use client";

import { topFoods } from "@/data/foody-data";

export default function TopFoodsSection() {
  return (
    <section id="foods" className="top-foods-section">
      <div className="page-container">
        <div className="section-header-center">
          <h2 className="section-title-upper">Top Foods</h2>
        </div>

        <div className="foods-row">
          {topFoods.map((food) => (
            <article key={food.id} className="food-item">
              <div className="food-thumb-wrap">
                <img src={food.image} alt={food.name} className="food-thumb" />
              </div>
              <h3 className="food-name">{food.name}</h3>
              <p className="food-meta">{food.subtitle}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
