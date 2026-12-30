"use client";

import {
  Hamburger,
  MagnifyingGlass,
  ShoppingCart,
  UserCircle,
  List,
  X,
} from "@phosphor-icons/react";
import { navLinks } from "@/data/foody-data";

export default function SiteHeader({
  activeNav,
  setActiveNav,
  cartCount,
  searchOpen,
  setSearchOpen,
  searchQuery,
  setSearchQuery,
  mobileMenuOpen,
  setMobileMenuOpen,
  onShowNotice,
}) {
  function handleNavClick(label) {
    setActiveNav(label);
    setMobileMenuOpen(false);
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
    if (searchQuery.trim()) {
      onShowNotice(`Showing results for "${searchQuery.trim()}"`);
    }
  }

  return (
    <header className="site-header">
      <div className="page-container">
        <div className="header-inner">
          <a href="#home" className="brand-link" onClick={() => handleNavClick("Home")}>
            <span className="brand-badge">
              <Hamburger size={20} weight="fill" />
            </span>
            <span>Foody</span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className={`nav-list ${mobileMenuOpen ? "nav-list-open" : ""}`}>
              {navLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`nav-link ${activeNav === item.label ? "nav-link-active" : ""}`}
                    onClick={() => handleNavClick(item.label)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              aria-label="Toggle search"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              {searchOpen ? <X size={20} weight="bold" /> : <MagnifyingGlass size={20} weight="bold" />}
            </button>

            <button
              type="button"
              className="icon-btn"
              aria-label="Shopping cart"
              onClick={() =>
                onShowNotice(
                  cartCount > 0
                    ? `You have ${cartCount} item${cartCount > 1 ? "s" : ""} in your cart`
                    : "Your cart is empty — add a salad to begin"
                )
              }
            >
              <ShoppingCart size={20} weight="bold" />
              <span className="cart-count">{cartCount}</span>
            </button>

            <button
              type="button"
              className="signin-btn"
              onClick={() => onShowNotice("Sign in dialog can be connected here")}
            >
              <span className="signin-btn-icon">
                <UserCircle size={18} weight="fill" />
              </span>
              <span>Sign in</span>
            </button>

            <button
              type="button"
              className="menu-toggle"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
            </button>
          </div>
        </div>
      </div>

      {searchOpen && (
        <div className="search-bar-panel">
          <div className="page-container">
            <form className="search-form" onSubmit={handleSearchSubmit}>
              <MagnifyingGlass size={18} weight="bold" />
              <input
                type="search"
                className="search-input"
                placeholder="Search salads, burgers, pizza, pasta..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
              <button type="submit" className="btn-primary">
                Search
              </button>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}
