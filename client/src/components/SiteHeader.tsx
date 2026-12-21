import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { COMPANY, NAV_LINKS } from "@/lib/company";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link
          href="/"
          className="brand"
          aria-label={`${COMPANY.legalName} home`}
        >
          <span className="brand-mark" aria-hidden="true">
            UT
          </span>
          <span className="brand-text">
            <strong>Unlimited Trends Ltd</strong>
            <em>UK electronics purchasing</em>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a
            className="btn btn-primary header-cta"
            href="/#enquiry"
            aria-label="Submit Stock List"
          >
            <span className="cta-full">Submit Stock List</span>
            <span className="cta-short">Submit</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`mobile-nav ${open ? "is-open" : ""}`}
        hidden={!open}
      >
        <nav aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a
            className="btn btn-primary"
            href="/#enquiry"
            onClick={() => setOpen(false)}
          >
            Submit Stock List
          </a>
        </nav>
      </div>
    </header>
  );
}
