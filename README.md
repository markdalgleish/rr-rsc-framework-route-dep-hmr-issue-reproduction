# rr-rsc-framework-route-dep-hmr-issue-reproduction

This is a reproduction of an HMR issue where editing a file imported by a client-first route results in the route component being re-mounted.

## Steps to reproduce

1. Run `pnpm install`
2. Run `pnpm dev`
3. Go to http://localhost:5173/client-first
4. Type something in the input field
5. Edit the message in `app/routes/client-first/message.ts`
6. The message updates via HMR but the input field is now empty

For comparison, this repro also contains `server-first` and `server-first-with-client-component` routes that are not affected by this issue.
