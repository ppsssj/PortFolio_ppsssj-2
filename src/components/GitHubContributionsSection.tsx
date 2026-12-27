import { useCallback, useState } from "react";
import { GitHubActivity } from "./GitHubActivity";

export function GitHubContributionsSection() {
  const [total, setTotal] = useState<number | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const updateTotal = useCallback((count: number | null, state: "loading" | "ready" | "error") => {
    setTotal(count);
    setStatus(state);
  }, []);

  return (
    <section className="anchor-section" id="github">
      <div className="block">
        <div className="github-activity-heading">
          <h2>
            GitHub Contributions
            <span className="c-heading-score__note" aria-live="polite">
              <span className="c-heading-score__arrow" aria-hidden="true">-&gt;</span>
              <span className="c-heading-score__value">{status === "error" ? "—" : total === null ? "—" : new Intl.NumberFormat("en-US").format(total)}</span>
              <sup>{status === "error" ? "UNAVAILABLE" : "ALL-TIME CONTRIBUTIONS"}</sup>
            </span>
          </h2>
        </div>
        <GitHubActivity onTotalChange={updateTotal} />
      </div>
    </section>
  );
}
