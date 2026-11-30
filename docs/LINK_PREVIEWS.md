# Automatic link previews

HTTP(S) Markdown links and `<Link>` open a card on click or Enter. The card requests the destination's title, description, site name and preview image. It prefers Open Graph metadata, then Twitter metadata, then HTML title/description. It does not execute page scripts or embed arbitrary HTML. Sites that require JavaScript, authentication, or block requests may have incomplete or unavailable previews.

## Server-backed apps

The browser requests `/api/link-preview?url=…` by default. Browsers cannot reliably fetch other sites' HTML directly because of CORS. Mount the exported Node handler at that route:

```js
import {linkPreviewHandler} from 'tasty-text/server';
export default linkPreviewHandler;
```

This repository includes `api/link-preview.js` for Vercel, and the same handler in Vite development/preview middleware. It uses Node 22 or newer. Import the server entry only in server code; it is separate from the React bundle.

Configure a different endpoint around your reader with `LinkPreviewProvider` (exported from `tasty-text`):

```tsx
<LinkPreviewProvider endpoint="/api/metadata">
  <TastyText><Content components={tastyComponents} /></TastyText>
</LinkPreviewProvider>
```

An endpoint on another origin must supply appropriate CORS headers. Requests omit browser credentials. The handler validates public IPs before every redirect and pins the resolved address for the connection, rejects credentials/custom ports, limits redirects, uses an eight-second deadline, and caps HTML at 1 MiB. It returns only bounded plain-text fields and a validated public image URL. Preview images load directly from the source with no referrer; a failed image is hidden. The handler bounds concurrency to eight requests per process; production hosts can apply their normal platform rate limits.

Metadata caches expire after an hour and hold up to 200 entries per process/browser. Closing a card cancels the browser request. Loading and failure states keep the source link available. Escape, outside click, and opening another reading overlay dismiss the card. Ctrl/Cmd-click and downloads keep native behavior; `preview={false}` opts out.

## Static sites

GitHub Pages cannot run a metadata endpoint. The showcase uses automatically generated `public/link-previews.json` instead. `npm run build:home` refreshes it from the URLs in the showcase source before building. `npm run generate:previews` refreshes it separately. Failed fetches retain an existing snapshot, or leave the plain link fallback. The snapshot records `fetchedAt`; it is not a live response at reading time.

```tsx
<LinkPreviewProvider endpoint={null} snapshotUrl="/link-previews.json">
  <TastyText><Content components={tastyComponents} /></TastyText>
</LinkPreviewProvider>
```

When both an endpoint and snapshot are configured, the endpoint is tried first and the snapshot is a fallback. Set `VITE_LINK_PREVIEW_ENDPOINT` at build time to use a live service for the static showcase. Ordinary library consumers must supply a live endpoint or their own generated snapshot; importing the React component does not create a server.

No author-written description or image is needed. `Link`'s existing `summary` and Markdown titles remain optional fallback context.
