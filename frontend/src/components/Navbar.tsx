import { useState } from "react";
import { NavLink } from "react-router-dom";
import { navLinks } from "../data/content";
import Icon from "./Icon";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${
      isActive ? "bg-forest-700 text-cream-50" : "text-forest-800 hover:bg-forest-100"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-sage-200/60 bg-cream-100/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <NavLink to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-800 text-cream-50">
            <Icon name="sprout" className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-semibold text-forest-900">FarmLedger</span>
        </NavLink>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === "/"}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:block">
          <NavLink to="/farmer-profile" className="btn-primary text-sm">
            Check my score
            <Icon name="arrow-right" className="h-4 w-4" />
          </NavLink>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-forest-800 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
        </button>
      </nav>

      {open && (
        <div className="border-t border-sage-200/60 bg-cream-100 px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === "/"} onClick={() => setOpen(false)}>
                {link.label}
              </NavLink>
            ))}
            <NavLink to="/farmer-profile" className="btn-primary mt-2 justify-center text-sm" onClick={() => setOpen(false)}>
              Check my score
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
