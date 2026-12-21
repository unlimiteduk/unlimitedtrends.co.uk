import { PageShell } from "@/components/PageShell";
import { COMPANY } from "@/lib/company";

export default function Privacy() {
  return (
    <PageShell
      title="Privacy notice | Unlimited Trends Ltd"
      description="How Unlimited Trends Ltd handles trade enquiry information submitted through unlimitedtrends.co.uk."
      path="/privacy"
    >
      <article className="legal-page wrap">
        <p className="eyebrow">Privacy notice</p>
        <h1>How we handle enquiry information.</h1>
        <p className="lede">
          This notice explains how {COMPANY.legalName} uses information sent
          through {COMPANY.domain.replace("https://", "")}. It covers the public
          trade enquiry form and direct contact with the trade desk.
        </p>

        <section>
          <h2>Who we are</h2>
          <p>
            {COMPANY.legalName} is the controller of enquiry information
            received through this website. The company is registered in{" "}
            {COMPANY.jurisdiction} under company number {COMPANY.companyNumber}.
            The office address is {COMPANY.addressFull}. Questions can be sent
            to <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
          </p>
        </section>

        <section>
          <h2>What you share</h2>
          <p>
            The enquiry form collects your name, company, work email, enquiry
            type, approximate volume, stock location, message and any stock-list
            file you choose to attach. Attachments are optional. If you email
            the trade desk directly, we receive the details you include in that
            correspondence.
          </p>
        </section>

        <section>
          <h2>How the information is used</h2>
          <p>
            We use enquiry details to assess stock or requirements, reply to
            you, and discuss a possible trading relationship. Submitting an
            enquiry does not commit you to a transaction and does not subscribe
            you to marketing emails.
          </p>
        </section>

        <section>
          <h2>Form processing</h2>
          <p>
            Website enquiries are transmitted through Formspree, which delivers
            the submission to the trade desk at {COMPANY.email}. If a file is
            attached and the form service cannot accept it, you will be asked to
            email the stock list directly. Please do not include passwords,
            payment card details, identity documents or unrelated personal data.
          </p>
        </section>

        <section>
          <h2>Lawful basis and retention</h2>
          <p>
            We process enquiry information because it is necessary to respond to
            your request and to take steps at your request before entering a
            contract. Enquiry records are kept for as long as needed to handle
            the enquiry and any resulting trade relationship, then deleted or
            archived in line with ordinary business record-keeping.
          </p>
        </section>

        <section>
          <h2>Cookies</h2>
          <p>
            This public website does not use marketing or analytics cookies.
            Essential technical storage may be used by the hosting platform to
            deliver the site securely.
          </p>
        </section>

        <section>
          <h2>Your rights</h2>
          <p>
            You may ask for access to, correction of, or deletion of personal
            information we hold about your enquiry. Contact{" "}
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> and include
            enough detail for us to locate the relevant correspondence.
          </p>
        </section>

        <section>
          <h2>Confidential material</h2>
          <p>
            If you need an NDA or have data erasure requirements, contact the
            trade desk before sharing confidential stock lists or customer
            device information.
          </p>
        </section>
      </article>
    </PageShell>
  );
}
