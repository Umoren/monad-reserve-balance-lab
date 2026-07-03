# Performance Notes

This site currently uses `output: "export"`, so the optimization target is static generation, not a server-rendered runtime.

Current choices:

- Dynamic lesson, source, finding, and test pages use `generateStaticParams()`, `dynamic = "force-static"`, and `dynamicParams = false`.
- The search trigger stays in the navbar, but the full command dialog is lazy-loaded behind `Suspense`.
- Search result navigation gives immediate pending feedback before route navigation.
- `app/loading.tsx` provides a lightweight fallback for route transitions.

Partial prerendering is intentionally not enabled while static export is active. If the site moves to a server runtime later, revisit Next.js partial prerendering and cache settings at that point.
