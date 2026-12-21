import {
  BadgeCheck,
  ClipboardCheck,
  FileCheck2,
  Landmark,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageShell } from "@/components/PageShell";
import { COMPANY } from "@/lib/company";

const categories = [
  {
    id: "macbooks",
    label: "MacBooks",
    title: "MacBook Air, MacBook Pro and earlier MacBook models",
    copy: "We purchase MacBooks across Air, Pro and earlier generations, including Intel and Apple silicon machines. Single-model lots and mixed-generation batches are both considered.",
    points: [
      "All generations considered",
      "Working, graded, untested and faulty units",
      "Please include processor, memory, storage and charger status where known",
    ],
  },
  {
    id: "ipads",
    label: "iPads",
    title: "iPad, iPad Air, iPad Pro and iPad mini",
    copy: "iPad stock is assessed by model, storage, connectivity and condition. Wi-Fi and cellular units can be listed together if they are clearly identified.",
    points: [
      "Wi-Fi and cellular models",
      "Screen, battery and housing condition noted",
      "Accessories listed separately where possible",
    ],
  },
  {
    id: "desktops",
    label: "iMac & Mac mini",
    title: "iMac and Mac mini desktop stock",
    copy: "Desktop Apple hardware is purchased as complete units. Include year or chip, memory, storage and whether the original power supply is present.",
    points: [
      "iMac and Mac mini",
      "Standard and upgraded specifications",
      "Cosmetic and functional condition recorded",
    ],
  },
  {
    id: "iphones",
    label: "iPhones",
    title: "iPhone handsets for wholesale purchase",
    copy: "We buy iPhone stock in single-model and mixed lots. Network status, storage and known faults should be stated so the written offer reflects the batch accurately.",
    points: [
      "Unlocked stock preferred; disclose network status",
      "Screen, battery and housing faults considered",
      "iCloud activation lock must be removed",
    ],
  },
  {
    id: "watch",
    label: "Watch & Accessories",
    title: "Apple Watch and related accessories",
    copy: "Apple Watch units, straps, chargers and related accessories can be offered with device stock or as a separate line. Note series, size and whether charging accessories are included.",
    points: [
      "Apple Watch with or without straps and chargers",
      "Boxed or loose accessories",
      "Condition and completeness stated per line",
    ],
  },
  {
    id: "laptops",
    label: "Corporate Laptops",
    title: "Corporate laptop fleets and mixed commercial batches",
    copy: "Corporate laptop refreshes and mixed commercial batches are considered alongside Apple stock. Provide manufacturer, model, specification, quantity and condition.",
    points: [
      "Single models or mixed fleet lots",
      "Working, used, untested and faulty units",
      "Disclose BIOS, firmware or management locks",
    ],
  },
] as const;

const conditions = [
  "Grades A–D",
  "Untested",
  "Faulty / BER",
  "Working",
] as const;

const standards = [
  {
    icon: FileCheck2,
    title: "Written offers before commitment",
    copy: "We issue a written, model-by-model valuation before you commit stock. Price, condition assumptions and settlement terms are set out for review.",
  },
  {
    icon: ClipboardCheck,
    title: "Transparent grading",
    copy: "Working, graded, untested and faulty units are assessed against the information you provide. Differences found later are raised before settlement is completed.",
  },
  {
    icon: Truck,
    title: "UK collection",
    copy: "Once an offer is accepted, collection is arranged against the agreed list, location and timing.",
  },
  {
    icon: Landmark,
    title: "Prompt BACS",
    copy: "Payment is made by BACS in line with the accepted written offer, after the agreed checks on the collected stock.",
  },
  {
    icon: ShieldCheck,
    title: "NDA & data erasure available",
    copy: "Mutual NDA documentation and data erasure records are available on request, before confidential manifests are shared.",
  },
  {
    icon: BadgeCheck,
    title: "Repeat trade accounts",
    copy: "Suppliers with ongoing volume can open a continuing trade conversation covering models, grades, collection cadence and settlement.",
  },
];

const partners = [
  {
    title: "ITAD & Recyclers",
    copy: "Asset disposition firms and recyclers with graded, untested or mixed Apple and laptop stock requiring a clear wholesale outlet.",
  },
  {
    title: "Corporate IT",
    copy: "Internal IT teams releasing refresh stock, lease returns or surplus devices that need a documented buyer and collection path.",
  },
  {
    title: "Liquidators",
    copy: "Insolvency practitioners and liquidators disposing of hardware lots that must be valued, collected and settled against a written offer.",
  },
  {
    title: "Trade Distributors",
    copy: "Wholesale distributors seeking a purchasing partner for surplus, aged or mixed-condition Apple and corporate laptop inventory.",
  },
];

const faqs = [
  {
    q: "Do you buy faulty or BER stock?",
    a: "Yes. We consider working, used or graded, untested, and faulty or BER devices. Describe known faults and testing status so the written offer can reflect the batch accurately.",
  },
  {
    q: "Can I sell a mixed batch of models?",
    a: "Yes. Single-model lots and mixed batches are both considered. A line-by-line stock list with model, specification, quantity and condition produces the most useful valuation.",
  },
  {
    q: "How do you price stock?",
    a: "Offers are prepared model by model. We consider specification, condition, faults, lock status and current wholesale demand, then issue a written valuation before you commit.",
  },
  {
    q: "What is your iCloud and MDM policy?",
    a: "Devices must be free of iCloud activation locks. Any MDM or other management locks should be disclosed upfront. Locked units cannot be treated as freely resaleable stock.",
  },
  {
    q: "Can you sign an NDA or provide data erasure documentation?",
    a: "Yes. NDA and data erasure documentation are available on request. Contact the trade desk before sending confidential stock lists or customer device information.",
  },
  {
    q: "Which stock-list file formats can I send?",
    a: "CSV and Excel are preferred. PDF, Word, JPG, PNG and WebP files can also be attached. Include model, specification, quantity, condition, lock status and collection location.",
  },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const category = categories[activeCategory];

  return (
    <PageShell
      title="Unlimited Trends Ltd | UK Apple & Electronics Wholesale Buyer"
      description="Unlimited Trends Ltd is a UK B2B buyer of MacBooks, iPads, iPhones and corporate laptops. Written model-by-model offers, UK collection and BACS settlement."
      path="/"
    >
      <section className="hero" id="top">
        <div className="hero-media" aria-hidden="true">
          <img
            src="/images/hero-macbook-row.jpg"
            alt=""
            width={1600}
            height={900}
          />
        </div>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">UK B2B Apple & electronics purchasing</p>
            <h1>
              Wholesale Apple and corporate electronics, bought with a written
              offer.
            </h1>
            <p className="lede">
              Unlimited Trends Ltd purchases MacBooks, iPads, iMac and Mac mini,
              iPhones, Apple Watch and corporate laptops from ITAD companies,
              corporate IT teams, liquidators and trade distributors.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#enquiry">
                Submit Stock List
              </a>
              <a className="btn btn-ghost" href={`mailto:${COMPANY.email}`}>
                Trade Desk
              </a>
            </div>
          </div>
        </div>
        <div className="trust-strip" aria-label="Verifiable commercial facts">
          <div className="wrap trust-strip-inner">
            <p>Registered in England & Wales · Co. {COMPANY.companyNumber}</p>
            <p>Office 23, Whitton, London</p>
            <p>Written Model-by-Model Offers</p>
            <p>Prompt BACS Settlement</p>
          </div>
        </div>
      </section>

      <section className="section section-light" id="what-we-buy">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">What we buy</p>
            <h2>A structured buying list for wholesale suppliers.</h2>
            <p>
              Single models or mixed-condition batches. Share specifications,
              quantities and known faults for a written valuation.
            </p>
          </div>

          <div className="buying-layout">
            <figure className="buying-photo">
              <img
                src="/images/apple-lineup-stone.jpg"
                alt="Studio arrangement of a MacBook, iPad, Mac mini and iPhone"
                width={1200}
                height={900}
              />
            </figure>
            <div className="buying-matrix">
              <div
                className="category-tabs"
                role="tablist"
                aria-label="Hardware categories"
              >
                {categories.map((item, index) => (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    id={`tab-${item.id}`}
                    aria-selected={activeCategory === index}
                    aria-controls={`panel-${item.id}`}
                    tabIndex={activeCategory === index ? 0 : -1}
                    className={activeCategory === index ? "is-active" : ""}
                    onClick={() => setActiveCategory(index)}
                    onKeyDown={(event) => {
                      if (
                        event.key === "ArrowDown" ||
                        event.key === "ArrowRight"
                      ) {
                        event.preventDefault();
                        setActiveCategory((index + 1) % categories.length);
                      }
                      if (
                        event.key === "ArrowUp" ||
                        event.key === "ArrowLeft"
                      ) {
                        event.preventDefault();
                        setActiveCategory(
                          (index - 1 + categories.length) % categories.length,
                        );
                      }
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div
                className="category-panel"
                role="tabpanel"
                id={`panel-${category.id}`}
                aria-labelledby={`tab-${category.id}`}
              >
                <p className="eyebrow">{category.label}</p>
                <h3>{category.title}</h3>
                <p>{category.copy}</p>
                <ul>
                  {category.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <a className="text-link" href="#enquiry">
                  Include this category in your stock list
                </a>
              </div>
            </div>
          </div>

          <div className="condition-row" aria-label="Accepted conditions">
            {conditions.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <aside className="policy-callout">
            <ShieldCheck size={22} />
            <div>
              <h3>iCloud and MDM policy</h3>
              <p>
                Devices must be free of iCloud activation locks. Any MDM or
                management locks should be disclosed upfront so they can be
                reflected in the written offer.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-dark" id="standards">
        <div className="wrap standards-layout">
          <div>
            <div className="section-heading">
              <p className="eyebrow">Commercial standards</p>
              <h2>Why suppliers partner with Unlimited Trends Ltd.</h2>
              <p>
                The trading process is designed for professional sellers who
                need a documented buyer, a clear offer and a controlled
                handover.
              </p>
            </div>
            <div className="standards-grid">
              {standards.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title}>
                    <Icon size={20} />
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </article>
                );
              })}
            </div>
          </div>
          <figure className="standards-photo">
            <img
              src="/images/studio-macbooks-dark.jpg"
              alt="Space Black and silver MacBook Pros on dark architectural slate"
              width={1200}
              height={900}
            />
          </figure>
        </div>
      </section>

      <section className="section section-muted" id="process">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">Wholesale process</p>
            <h2>Three steps from stock list to settlement.</h2>
            <p>
              Each stage is confirmed in writing so quantity, condition,
              collection and payment remain aligned.
            </p>
          </div>
          <ol className="process-grid">
            <li>
              <span>01</span>
              <h3>Share manifest / stock list</h3>
              <p>
                Send models, specifications, quantities, condition, lock status
                and collection location. Attach a CSV or Excel file where you
                have one.
              </p>
            </li>
            <li>
              <span>02</span>
              <h3>Written model-by-model offer</h3>
              <p>
                We review the list, clarify any gaps and issue a written
                valuation covering price, condition assumptions and commercial
                terms.
              </p>
            </li>
            <li>
              <span>03</span>
              <h3>Collection & BACS settlement</h3>
              <p>
                After you accept the offer, UK collection is coordinated and
                payment is made by BACS under the agreed terms.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section section-light" id="partners">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">Who we work with</p>
            <h2>Built for professional sellers and trade counterparties.</h2>
          </div>
          <div className="partner-grid">
            {partners.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted" id="faq">
        <div className="wrap faq-layout">
          <div className="section-heading">
            <p className="eyebrow">Supplier FAQ</p>
            <h2>Straight answers for trade sellers.</h2>
            <p>
              If your question is specific to a live lot, contact the trade desk
              with the stock list.
            </p>
          </div>
          <div className="faq-list">
            {faqs.map((item, index) => {
              const open = openFaq === index;
              return (
                <div
                  className={`faq-item ${open ? "is-open" : ""}`}
                  key={item.q}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-button-${index}`}
                      onClick={() => setOpenFaq(open ? -1 : index)}
                    >
                      {item.q}
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-button-${index}`}
                    hidden={!open}
                  >
                    <p>{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-enquiry" id="enquiry">
        <div className="wrap enquiry-layout">
          <div>
            <p className="eyebrow">Trade & valuation enquiry</p>
            <h2>Submit stock details to the trade desk.</h2>
            <p className="lede">
              Use the form for a sale, an ongoing partnership, a purchasing
              requirement, or a diagnostics and repair enquiry. Attach a stock
              list if it is ready.
            </p>
            <EnquiryForm />
          </div>
          <aside className="trade-card">
            <p className="panel-kicker">Direct trade desk</p>
            <h3>Speak with Unlimited Trends Ltd</h3>
            <p>
              For live lots, NDA requests or collection planning, contact the
              trade desk directly.
            </p>
            <dl>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                </dd>
              </div>
              <div>
                <dt>Office</dt>
                <dd>{COMPANY.addressLine}</dd>
              </div>
              <div>
                <dt>Company</dt>
                <dd>
                  Registered in England & Wales
                  <br />
                  Company No. {COMPANY.companyNumber}
                </dd>
              </div>
            </dl>
            <a className="btn btn-ghost" href={`mailto:${COMPANY.email}`}>
              Email the trade desk
            </a>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
