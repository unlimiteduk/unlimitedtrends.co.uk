import { Link } from "wouter";
import { COMPANY } from "@/lib/company";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-brand">{COMPANY.legalName}</p>
          <p>
            UK B2B Apple and electronics wholesale purchasing, bulk stock
            acquisition, ongoing trade supply partnerships, and diagnostics and
            repair.
          </p>
        </div>
        <div>
          <p className="footer-label">Trade desk</p>
          <p>
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </p>
          <p>{COMPANY.addressFull}</p>
        </div>
        <div>
          <p className="footer-label">Company</p>
          <p>Registered in {COMPANY.jurisdiction}</p>
          <p>Company No. {COMPANY.companyNumber}</p>
          <p>
            <Link href="/privacy">Privacy notice</Link>
          </p>
        </div>
      </div>
      <div className="wrap footer-legal">
        <p>
          {COMPANY.legalName} · Registered in {COMPANY.jurisdiction} · Company
          No. {COMPANY.companyNumber} · {COMPANY.addressLine}
        </p>
      </div>
    </footer>
  );
}
