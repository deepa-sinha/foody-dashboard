"use client";

import { GooglePlayLogo, AppleLogo, Hamburger, Star } from "@phosphor-icons/react";

export default function AppPromoSection({ onShowNotice }) {
  return (
    <section className="app-promo-section" aria-label="Download the Foody app">
      <div className="page-container">
        <div className="promo-layout">
          <div className="promo-copy">
            <h2 className="promo-heading">Get 20% Discount</h2>
            <p className="promo-text">
              Get flat 20% off on your first order through The Foody App.
            </p>

            <div className="store-buttons">
              <button
                type="button"
                className="store-btn"
                onClick={() => onShowNotice("Google Play link can be added here")}
              >
                <GooglePlayLogo size={24} weight="fill" />
                <span className="store-btn-text">
                  <span className="store-small">Get it on</span>
                  <span className="store-name">Google Play</span>
                </span>
              </button>

              <button
                type="button"
                className="store-btn"
                onClick={() => onShowNotice("App Store link can be added here")}
              >
                <AppleLogo size={24} weight="fill" />
                <span className="store-btn-text">
                  <span className="store-small">Download on the</span>
                  <span className="store-name">App Store</span>
                </span>
              </button>
            </div>
          </div>

          <div className="promo-visual">
            <div className="promo-burger-box">
              <img
                src="/images/tasty-burger.jpg"
                alt="Tall gourmet double cheeseburger"
                className="promo-burger-img"
              />
            </div>

            <div className="phone-frame" aria-hidden="true">
              <div className="phone-screen">
                <div className="phone-notch"></div>
                <div className="phone-topbar">
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    <Hamburger size={13} weight="fill" color="#dc5b44" />
                    Foody
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "2px", color: "#eb9338" }}>
                    <Star size={11} weight="fill" />
                    4.9
                  </span>
                </div>

                <div className="phone-banner">
                  <p className="phone-banner-title">Flat 20% Off</p>
                  <p className="phone-banner-sub">On your first order today</p>
                </div>

                <div className="phone-grid-row">
                  <div className="phone-mini-card">
                    <img src="/images/top-pizza.jpg" alt="" className="phone-mini-img" />
                    <span className="phone-mini-label">Pizza</span>
                  </div>
                  <div className="phone-mini-card">
                    <img src="/images/top-pasta.jpg" alt="" className="phone-mini-img" />
                    <span className="phone-mini-label">Pasta</span>
                  </div>
                </div>

                <div className="phone-cta">Order Now</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
