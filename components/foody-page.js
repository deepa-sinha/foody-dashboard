"use client";

import { useState, useEffect } from "react";
import { CheckCircle } from "@phosphor-icons/react";
import SiteHeader from "@/components/site-header";
import HeroSection from "@/components/hero-section";
import SaladCarousel from "@/components/salad-carousel";
import CategoriesSection from "@/components/categories-section";
import DeliverySection from "@/components/delivery-section";
import TopFoodsSection from "@/components/top-foods-section";
import TeamSection from "@/components/team-section";
import AppPromoSection from "@/components/app-promo-section";
import SiteFooter from "@/components/site-footer";

export default function FoodyPage() {
  const [activeNav, setActiveNav] = useState("Home");
  const [cartCount, setCartCount] = useState(0);
  const [favorites, setFavorites] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!notice) {
      return undefined;
    }
    const timer = setTimeout(() => {
      setNotice("");
    }, 2600);
    return () => clearTimeout(timer);
  }, [notice]);

  function handleShowNotice(message) {
    setNotice(message);
  }

  function handleAddToCart(itemName) {
    setCartCount((prev) => prev + 1);
    setNotice(`Added ${itemName} to cart`);
  }

  function handleToggleFavorite(id, itemName) {
    const exists = favorites.includes(id);
    if (exists) {
      setFavorites((prev) => prev.filter((item) => item !== id));
      setNotice(`Removed ${itemName} from favorites`);
    } else {
      setFavorites((prev) => [...prev, id]);
      setNotice(`Saved ${itemName} to favorites`);
    }
  }

  return (
    <div className="foody-shell">
      <SiteHeader
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        cartCount={cartCount}
        searchOpen={searchOpen}
        setSearchOpen={setSearchOpen}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onShowNotice={handleShowNotice}
      />

      <main>
        <HeroSection onShowNotice={handleShowNotice} />
        <SaladCarousel
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onAddToCart={handleAddToCart}
        />
        <CategoriesSection onAddToCart={handleAddToCart} />
        <DeliverySection />
        <TopFoodsSection />
        <TeamSection />
        <AppPromoSection onShowNotice={handleShowNotice} />
      </main>

      <SiteFooter />

      {notice && (
        <div className="toast-banner" role="status" aria-live="polite">
          <span className="toast-icon">
            <CheckCircle size={18} weight="fill" />
          </span>
          <span>{notice}</span>
        </div>
      )}
    </div>
  );
}
