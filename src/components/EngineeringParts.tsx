import type { ReactNode } from "react";

export type EngineeringSource = { label: string; href: string };

export function EngineeringSummary({ problem, solution, result }: { problem: string; solution: string; result: string }) {
  return (
    <dl className="case-prs">
      <div><dt>문제</dt><dd>{problem}</dd></div>
      <div><dt>해결</dt><dd>{solution}</dd></div>
      <div><dt>결과</dt><dd>{result}</dd></div>
    </dl>
  );
}

export function EngineeringDetails({ summary, children, sources }: { summary: string; children: ReactNode; sources: EngineeringSource[] }) {
  return (
    <details className="case-details">
      <summary>{summary} <span aria-hidden="true">+</span></summary>
      <div className="case-details__body">
        {children}
        <p className="case-details__sources">
          {sources.map((source) => (
            <a className="case-engineering__source" href={source.href} target="_blank" rel="noreferrer" key={source.href}>{source.label} ↗</a>
          ))}
        </p>
      </div>
    </details>
  );
}
