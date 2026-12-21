import { FileText, Upload } from "lucide-react";
import { FormEvent, useState } from "react";
import { COMPANY } from "@/lib/company";

const ENQUIRY_TYPES = [
  "Sell Stock",
  "Ongoing Trade Partnership",
  "Buy Trade Stock",
  "Diagnostics & Repairs",
] as const;

const VOLUMES = ["<50", "50–200", "200–500", "500+"] as const;

const ACCEPTED_FILES = ".pdf,.csv,.xlsx,.xls,.doc,.docx,.jpg,.jpeg,.png,.webp";

type Status = "idle" | "submitting" | "success" | "error";

export function EnquiryForm() {
  const [fileName, setFileName] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch(COMPANY.formEndpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error(
          "The enquiry service could not accept this submission.",
        );
      }

      setStatus("success");
      form.reset();
      setFileName("");
    } catch {
      setStatus("error");
      setError(
        `We could not send the form just now. Email ${COMPANY.email} with the same details, and attach your stock list if you have one.`,
      );
    }
  };

  return (
    <form className="enquiry-form" onSubmit={onSubmit} noValidate={false}>
      <input
        type="hidden"
        name="_subject"
        value="Trade enquiry — Unlimited Trends Ltd"
      />
      <div className="form-grid">
        <label className="field field-wide">
          <span>Enquiry type</span>
          <select name="enquiry_type" required defaultValue="Sell Stock">
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label className="field">
          <span>Company</span>
          <input
            name="company"
            type="text"
            autoComplete="organization"
            required
          />
        </label>
        <label className="field">
          <span>Work email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="name@company.co.uk"
          />
        </label>
        <label className="field">
          <span>Approximate volume</span>
          <select name="volume" required defaultValue="">
            <option value="" disabled>
              Select units
            </option>
            {VOLUMES.map((volume) => (
              <option key={volume} value={volume}>
                {volume}
              </option>
            ))}
          </select>
        </label>
        <label className="field field-wide">
          <span>Stock location</span>
          <input
            name="location"
            type="text"
            required
            placeholder="Town, city or postcode"
          />
        </label>
        <label className="field field-wide">
          <span>Details</span>
          <textarea
            name="details"
            rows={5}
            required
            placeholder="Models, specifications, condition, lock status and any collection deadline."
          />
        </label>
      </div>

      <div className="file-field">
        <input
          id="stock-list"
          name="attachment"
          type="file"
          accept={ACCEPTED_FILES}
          onChange={(event) => {
            setFileName(event.target.files?.[0]?.name ?? "");
          }}
        />
        <label htmlFor="stock-list" className="file-label">
          {fileName ? <FileText size={18} /> : <Upload size={18} />}
          <span>
            <strong>
              {fileName ? fileName : "Attach a stock list (optional)"}
            </strong>
            <em>PDF, Excel, CSV, Word, JPG, PNG or WebP</em>
          </span>
        </label>
      </div>

      <div className="form-footer">
        <p>
          Submitting an enquiry does not commit you to a sale. We issue written
          terms before any collection is booked. See our{" "}
          <a href="/privacy">privacy notice</a>.
        </p>
        <button
          className="btn btn-primary"
          type="submit"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Sending…" : "Submit enquiry"}
        </button>
      </div>

      {status === "success" && (
        <p className="form-status is-success" role="status">
          Thank you. Your enquiry has been sent to the trade desk. We will
          review the details and reply by email.
        </p>
      )}
      {status === "error" && (
        <p className="form-status is-error" role="alert">
          {error}{" "}
          <a href={`mailto:${COMPANY.email}?subject=Trade%20enquiry`}>
            Email {COMPANY.email}
          </a>
        </p>
      )}
    </form>
  );
}
