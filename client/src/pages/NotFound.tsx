import { PageShell } from "@/components/PageShell";

export default function NotFound() {
  return (
    <PageShell
      title="Page not found | Unlimited Trends Ltd"
      description="The requested page could not be found on unlimitedtrends.co.uk."
      path="/404"
    >
      <section className="legal-page wrap">
        <p className="eyebrow">404</p>
        <h1>This page is not available.</h1>
        <p className="lede">
          The address may have changed. Return to the homepage or contact the
          trade desk if you were trying to send a stock list.
        </p>
        <p>
          <a className="btn btn-primary" href="/">
            Return to homepage
          </a>
        </p>
      </section>
    </PageShell>
  );
}
