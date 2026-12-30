"use client";

import { ShoppingBagOpen, Storefront, Popcorn } from "@phosphor-icons/react";

export default function DeliverySection() {
  return (
    <section id="services" className="delivery-section">
      <div className="page-container">
        <div className="delivery-layout">
          <div className="delivery-copy">
            <span className="eyebrow">PIZZA DELIVERY</span>
            <h2 className="delivery-heading">Get Started Today!</h2>
            <p className="delivery-lead">
              Everything you need to enjoy fresh meals and fast restaurant delivery.
            </p>
            <p className="delivery-paragraph">
              Order straight from local kitchens prepared with seasonal produce, warm artisan breads, and chef-crafted sauces delivered straight to your table.
            </p>

            <div className="feature-row">
              <article className="feature-card feature-card-blue">
                <span className="feature-icon-box feature-icon-teal">
                  <ShoppingBagOpen size={26} weight="fill" />
                </span>
                <h3 className="feature-title">Food Order</h3>
                <p className="feature-text">
                  Freshly prepared dishes brought hot and ready right to your doorstep.
                </p>
              </article>

              <article className="feature-card feature-card-peach">
                <span className="feature-icon-box feature-icon-amber">
                  <Storefront size={26} weight="fill" />
                </span>
                <h3 className="feature-title">Promote Restaurant</h3>
                <p className="feature-text">
                  Reach hungry guests nearby and highlight your signature kitchen menu.
                </p>
              </article>
            </div>
          </div>

          <div className="delivery-media">
            <div className="circle-portrait">
              <img
                src="/images/woman-pizza.jpg"
                alt="Smiling young woman enjoying a fresh slice of pizza"
                className="circle-portrait-image"
              />
            </div>

            <span className="floating-snack-chip" aria-hidden="true">
              <Popcorn size={28} weight="fill" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
