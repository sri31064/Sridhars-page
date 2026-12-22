import { standards, standardUrl } from "./standards";

export default function ResourcesSidebar() {
  return (
    <aside className="resources">
      <h2 className="resources-heading">Resources- only reference</h2>
      <p className="resources-intro">
        Key API standards for materials, corrosion, and equipment integrity,
        paired with the closest OISD documents on the same subject. Each link
        opens in a new tab. OISD does not have a one-to-one equivalent for every
        API document.
      </p>

      <div className="resource-grid">
        <div className="resource-grid-head">
          <span>API standard</span>
          <span>Related OISD standard</span>
        </div>

        {standards.map((standard) => (
          <div
            className="resource-row"
            key={standard.links.map((link) => link.code).join("+")}
          >
            <div className="resource-cell">
              <p className="resource-links">
                {standard.links.map((link, i) => (
                  <span key={link.code}>
                    {i > 0 && <span className="resource-sep"> · </span>}
                    <a
                      href={standardUrl(link.code)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </a>
                  </span>
                ))}
              </p>
              <p className="resource-desc">{standard.description}</p>
            </div>

            <div className="resource-cell resource-cell-oisd">
              <p className="resource-links">
                {standard.oisd.links.map((link, i) => (
                  <span key={link.label}>
                    {i > 0 && <span className="resource-sep"> · </span>}
                    <a href={link.url} target="_blank" rel="noopener noreferrer">
                      {link.label}
                    </a>
                  </span>
                ))}
              </p>
              <p className="resource-desc">{standard.oisd.description}</p>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
