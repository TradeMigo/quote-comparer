# Contributing to the Quote comparer

Thanks for helping. This tool is used by real homeowners to make real decisions, so accuracy and plain English matter more than features.

## Ways to help

- **Report a wrong number or out-of-date rule.** Open a "Rule or rate change" issue and link the official source (GOV.UK, HMRC, HSE, Planning Portal, Citizens Advice).
- **Fix a bug** or improve accessibility, mobile layout or print output.
- **Suggest an improvement** with a "Feature request" issue. Please open an issue before starting anything big, so we can agree the approach first.

## Running it locally

You need Node.js 22.12 or newer.

```bash
npm install
npm run dev        # open the URL it prints
npm test           # run the unit tests
npm run build      # typecheck and build to dist/
```

## How the code is laid out

- `src/lib/` holds the rules and calculations as plain TypeScript functions, with tests next to them (`*.test.ts`). **Any change to a rate, threshold or rule goes here, with a test and a source link in a comment.**
- `src/QuoteComparer.tsx` is the form and results, in React.
- `src/ui/` holds the shared icons, logo, money helpers and page frame.
- `src/styles.css` comes from the TradeMigo design system; `src/shell.css` styles the page frame.

## Rules for pull requests

1. **Nothing leaves the browser.** No network requests, analytics, cookies, third-party scripts or storage of what people type. This is the tool's main promise.
2. **Cite your source.** Changes to UK rules, rates or thresholds need a link to an official source in the PR and in a code comment.
3. **Add or update tests** for anything in `src/lib/`.
4. **Plain English, UK spelling.** Short sentences, no jargon. "You'll be paid", not "net remuneration".
5. **Accessible.** Keep labels on every input, keyboard support and visible focus. Check it on a phone-sized screen.
6. `npm test` and `npm run build` must pass. CI runs both on every pull request.

By contributing, you agree that your contribution is licensed under the MIT licence in this repository.
