import { corrosionMechanisms } from "./corrosionMechanismsData";

export default function CorrosionMechanisms() {
  return (
    <section className="mechanisms">
      <div className="mechanisms-header">
        <h2 className="mechanisms-title">Corrosion Damage Mechanisms</h2>
        <p className="mechanisms-intro">
          Common corrosion damage mechanisms in ferrous and non-ferrous systems.
          Each entry shows a figure copied from a public NTSB pipeline
          investigation report, explains the exact case and figure, and lists
          visual features to identify in the image. Where a report documented a
          related mechanism rather than an isolated laboratory case, the case
          context says so.
        </p>
      </div>

      <div className="mechanisms-list">
        {corrosionMechanisms.map((m) => (
          <article key={m.name} className="card mechanism-card">
            <h3 className="card-title mechanism-name">{m.name}</h3>
            <p className="mechanism-systems">
              <strong>Typical systems:</strong> {m.systems}
            </p>
            <p className="card-summary">{m.description}</p>
            <p className="mechanism-diff">
              <strong>How it differs:</strong> {m.differsFrom}
            </p>

            <figure className="mechanism-image">
              <a
                href={m.imageUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open full-size report figure: ${m.imageLabel}`}
              >
                <img src={m.imageUrl} alt={m.imageLabel} loading="lazy" />
              </a>
              <figcaption>
                <strong>Report figure:</strong> {m.imageLabel}
                <span className="mechanism-image-source">{m.imageSource}</span>
              </figcaption>
            </figure>

            <div className="mechanism-features">
              <p className="mechanism-features-title">
                Features to identify in the image
              </p>
              <ul>
                {m.imageFeatures.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            <p className="mechanism-case">
              <strong>Source / case context:</strong> {m.caseContext}
            </p>
            <div className="mechanism-links">
              <a
                className="card-link"
                href={m.imageUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open full-size report figure &rarr;
              </a>
              <a
                className="card-link"
                href={m.caseSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Source/case report: {m.caseSourceLabel} &rarr;
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
