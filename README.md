<p align="center"><img src="public/favicon.svg" width="64" alt="" /></p>

<h1 align="center">Quote comparer</h1>

<p align="center">Compare up to four tradesperson quotes side by side: the real price with VAT, deposits, what's included and what to ask.<br/>A free, open-source tool for homeowners, from <a href="https://www.trademigo.co.uk">TradeMigo</a>.</p>

<p align="center">
  <a href="https://www.trademigo.co.uk/tools/compare-quotes"><strong>Use it free on trademigo.co.uk</strong></a> ·
  <a href="#run-it-yourself">Run it yourself</a> ·
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

<p align="center">
  <a href="https://github.com/TradeMigo/quote-comparer/actions/workflows/ci.yml"><img src="https://github.com/TradeMigo/quote-comparer/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <img src="https://img.shields.io/badge/licence-MIT-06265D" alt="MIT licence" />
  <img src="https://img.shields.io/badge/data%20sent-none-EF243B" alt="No data sent" />
</p>

## What it does

- Enter up to four quotes from builders, plumbers, electricians or any trade
- Works out the real price once VAT is counted, and flags quotes where VAT isn't stated
- Flags deposits over 25%, cash-only payment, verbal quotes, missing guarantees and prices far below the others
- Lists the questions to ask each trade before you choose
- Print or save the comparison as a PDF

## Privacy

Everything runs in the browser. There's no server, no sign-in, no cookies and no analytics, and nothing anyone types is sent or saved. That's a rule for every contribution too: see [SECURITY.md](SECURITY.md).

## The rules behind it

- Deposit and payment advice follows [Citizens Advice guidance on getting work done](https://www.citizensadvice.org.uk/consumer/house-and-home/building-work-repairs-and-improvements/)
- VAT is counted at the standard 20% rate
- A price under 70% of the average of the other quotes is flagged as worth checking

This tool is a guide, not professional advice.

## Run it yourself

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
git clone https://github.com/TradeMigo/quote-comparer.git
cd quote-comparer
npm install
npm run dev
```

`npm test` runs the unit tests and `npm run build` builds a static site in `dist/` you can host anywhere. The included GitHub Pages workflow publishes a demo copy when it's switched on in **Settings > Pages**.

## Contributing

Found a wrong number, an out-of-date rule or a bug? [Open an issue](https://github.com/TradeMigo/quote-comparer/issues/new/choose) or send a pull request. Rules and calculations live in `src/lib/` with tests next to them. Read [CONTRIBUTING.md](CONTRIBUTING.md) first; it's short.

## More free tools from TradeMigo

| For homeowners | For tradespeople |
|---|---|
| [Quote comparer](https://github.com/TradeMigo/quote-comparer) | [CIS calculator](https://github.com/TradeMigo/cis-calculator) |
| [Who do I need?](https://github.com/TradeMigo/who-do-i-need) | [Invoice and quote generator](https://github.com/TradeMigo/invoice-generator) |
| [Job brief builder](https://github.com/TradeMigo/job-brief-builder) | [Day rate and VAT calculator](https://github.com/TradeMigo/day-rate-calculator) |

## Licence

Code: [MIT](LICENSE). The TradeMigo name and logo aren't covered by the licence: see [TRADEMARKS.md](TRADEMARKS.md).

TradeMigo is a product of Wye Analytics Ltd. Contact: hello@trademigo.co.uk
