import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import "./styles.css";
import "./shell.css";
import { Shell } from "./ui/Shell";
import { QuoteComparer } from "./QuoteComparer";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Shell repo="quote-comparer" eyebrow="Free tool for homeowners" title={<>Compare quotes <span className="accent">side by side</span></>}
      lead="Got quotes from a few trades? Pop them in to see the real price with VAT, how big each deposit is, what's included and what to ask before you say yes. Free, and nothing you type is saved.">
      <QuoteComparer />
    </Shell>
  </StrictMode>,
);
