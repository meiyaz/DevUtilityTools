# DevTools

Small developer tools that run in the browser: JWT debugger, JSON format/tree/compare, Base64, URL encoder, API tester, regex tester, code snippets, UUIDs, timestamps and hashes.

Nothing you type is sent to a server, except requests you send with the API tester.

## Run

```
npm install
npm run dev
```

Open http://localhost:3000

## Layout

- `pages/` one file per page
- `features/` the tools themselves
- `lib/tools.ts` the functions behind them
- `components/`, `styles/` shared parts
