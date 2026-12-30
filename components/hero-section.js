"use client";

import { Play, Truck, ShoppingBag } from "@phosphor-icons/react";

export default function HeroSection({ onShowNotice }) {
  return (
    <section id="home" className="hero-section">
      <div className="page-container">
        <div className="hero-layout">
          <div className="hero-content">
            <h1 className="hero-title">
              Healthy <span className="hero-highlight-coral">Eating</span> is an{" "}
              <span className="hero-highlight-amber">Important</span> Part of Lifestyle
            </h1>

            <p className="hero-subtitle">
              We prepare delicious food for you with fresh ingredients, always.
            </p>

            <div className="hero-actions">
              <a href="#menu" className="btn-primary">
                Explore Now
              </a>
              <button
                type="button"
                className="play-btn"
                aria-label="Play kitchen story video"
                onClick={() => onShowNotice("Kitchen intro video coming soon")}
              >
                <Play size={18} weight="fill" />
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-bowl-frame">
              <img
                src="/images/hero-salad.jpg"
                alt="Fresh healthy salad bowl with grilled tofu, eggs, avocado, and greens"
                className="hero-bowl-image"
              />
            </div>

            <div className="offer-badge" id="offers">
              <span className="offer-value">20%</span>
              <span className="offer-label">Off</span>
            </div>

            <div className="delivery-card">
              <div className="delivery-row">
                <span className="delivery-icon">
                  <Truck size={18} weight="bold" />
                </span>
                <div>
                  <p className="delivery-title">Fast Delivery</p>
                  <p className="delivery-text">Promise to deliver within 30 mins</p>
                </div>
              </div>

              <div className="delivery-row">
                <span className="delivery-icon">
                  <ShoppingBag size={18} weight="bold" />
                </span>
                <div>
                  <p className="delivery-title">Pick Up</p>
                  <p className="delivery-text">Pickup delivery at your doorstep</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
