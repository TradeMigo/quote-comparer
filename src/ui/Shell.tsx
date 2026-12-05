import type { ReactNode } from "react";
import { Icon, Logo } from "./Icon";

const SITE = "https://www.trademigo.co.uk";

/** Page frame for the standalone tool: header, hero, the tool, and an open-source footer. */
export function Shell({ eyebrow, title, lead, repo, children }: { eyebrow: string; title: ReactNode; lead: string; repo: string; children: ReactNode }) {
  return (
    <div className="site">
      <header className="tm-header qc-noprint">
        <div className="wrap row" style={{ justifyContent: "space-between" }}>
          <a href={`${SITE}/tools`} aria-label="TradeMigo free tools" style={{ textDecoration: "none" }}><Logo size={28} /></a>
          <a className="link tm-gh" href={`https://github.com/TradeMigo/${repo}`}><Icon name="github" size={18} />Open source on GitHub</a>
        </div>
      </header>
      <main>
        <section className="tm-hero qc-noprint">
          <div className="wrap" style={{ maxWidth: 900 }}>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="tm-h1">{title}</h1>
            <p className="tm-lead">{lead}</p>
          </div>
        </section>
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap" style={{ maxWidth: 900 }}>{children}</div>
        </section>
      </main>
      <footer className="tm-footer qc-noprint">
        <div className="wrap stack">
          <p style={{ margin: 0 }}>
            A free, open-source tool from <a className="link" href={SITE}>TradeMigo</a>, the UK marketplace for homeowners and vetted local trades.{" "}
            <a className="link" href={`${SITE}/tools`}>More free tools</a> ·{" "}
            <a className="link" href={`https://github.com/TradeMigo/${repo}`}>Contribute on GitHub</a>
          </p>
          <p className="help" style={{ margin: 0 }}>MIT licensed. The TradeMigo name and logo are trademarks of Wye Analytics Ltd.</p>
        </div>
      </footer>
    </div>
  );
}
