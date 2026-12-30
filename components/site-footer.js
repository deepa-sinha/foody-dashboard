"use client";

import {
  Hamburger,
  GoogleLogo,
  FacebookLogo,
  InstagramLogo,
} from "@phosphor-icons/react";
import { footerColumns } from "@/data/foody-data";

export default function SiteFooter() {
  return (
    <footer id="footer" className="site-footer">
      <div className="page-container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="brand-link">
              <span className="brand-badge">
                <Hamburger size={20} weight="fill" />
              </span>
              <span>Foody</span>
            </a>

            <p className="footer-desc">
              Fresh ingredients, bold flavors, and quick doorstep delivery from kitchens you love across the city.
            </p>

            <div className="social-row">
              <a href="#footer" className="social-link" aria-label="Google">
                <GoogleLogo size={16} weight="bold" />
              </a>
              <a href="#footer" className="social-link" aria-label="Facebook">
                <FacebookLogo size={16} weight="fill" />
              </a>
              <a href="#footer" className="social-link" aria-label="Instagram">
                <InstagramLogo size={16} weight="bold" />
              </a>
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title} className="footer-col">
              <h3 className="footer-heading">{column.title}</h3>
              <ul className="footer-links">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="footer-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>Copyright &copy; 2026 The Foody</p>
          <p>Powered by The FOODY</p>
        </div>
      </div>
    </footer>
  );
}
