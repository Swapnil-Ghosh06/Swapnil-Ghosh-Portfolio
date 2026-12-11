import type { CaseStudy } from "@/data/portfolio";
import { CrowdCanvas } from "./CrowdCanvas";

export function WorkMedia({ study }: { study: CaseStudy }) {
  if (study.slug === "crowdshield")
    return (
      <div className="media media--dark">
        <CrowdCanvas />
        <span className="media__tag">density · flow · time to critical</span>
      </div>
    );
  if (study.image)
    return (
      <div className="media">
        <div className="media__frame">
          <span className="media__bar" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={study.image} alt={`${study.shortTitle} interface`} loading="lazy" />
        </div>
      </div>
    );
  return (
    <div className="media media--type">
      <p>
        8 hours.
        <br />
        <em>Zero to deployed.</em>
      </p>
      <span className="media__tag">Scope 1 · 2 · 3 · live over Socket.IO</span>
    </div>
  );
}
