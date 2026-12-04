# Connect In The Woods to Lazyweb

This is the fetched installation guide, adapted only to redact its signed query strings. The source guide says not to put signed links in a repository. Use the private signed installation link for the verification, token-issuance, and check requests below. Never store the ingestion token in this file or the repository.

The install has four parts: Tools, Own domain, Discovery, and Traffic. Deploy through the site's normal process, then complete the check in step 5. Lazyweb operates the crawler, index, tools, request classification, and analytics; site changes are wiring only. Do not implement retrieval, answers, sessions, or local analytics, and never seed the public index from private data.

## Before you start

- Website: `https://www.suprasl.online/`
- Approved public origin: `https://www.suprasl.online`
- Public site ID: `abad26b0-19b6-4fac-aefa-75868b49e643`
- Hosted base: `https://suprasl.thelazyweb.com`
- Own-domain base: `https://www.suprasl.online/agents`
- Page-read events URL: `https://suprasl.thelazyweb.com/events`

Generate a fresh UUID and use `install-<uuid>` as `YOUR_RUN_ID` for the session (maximum 100 characters). Send it in `X-Lazyweb-Test-Run-Id` on every Lazyweb or website test request, and append `lazyweb_test_run=YOUR_RUN_ID` to every page or guide URL opened in a browser. Keep the marker out of published links, snippets, and permanent configuration.

## 1. Tools

Serve this exact JSON with HTTP 200 and `application/json` at `/.well-known/lazyweb.json` on every approved origin, including `https://www.suprasl.online`:

```json
{
  "site_id": "abad26b0-19b6-4fac-aefa-75868b49e643",
  "verification_token": "7868a19361efb29b7fea95d8b4672ede6bae94fd563e731e",
  "version": "2"
}
```

This public marker proves ownership; it is not a credential. If the host cannot serve JSON, the alternative is a `lazyweb-verification` meta tag in the served homepage head. Preserve unrelated well-known files and tags.

Add the loader once to the shared public-page layout and keep it off private pages:

```html
<script defer src="https://app.thelazyweb.com/assets/lazyweb.js" data-lazyweb-site="abad26b0-19b6-4fac-aefa-75868b49e643"></script>
```

If a Content-Security-Policy is set, allow the script origin and fetch connections to `https://app.thelazyweb.com`, `https://suprasl.thelazyweb.com`, and `https://www.suprasl.online`.

After deployment, call the signed verification URL from the private installation link:

```text
POST https://app.thelazyweb.com/install/abad26b0-19b6-4fac-aefa-75868b49e643/verify
```

Include `Content-Type: application/json`, `X-Lazyweb-Test-Run-Id: YOUR_RUN_ID`, and `{}` as the body. The response must contain `ownership: true` and `snippet: true`. A false value means the public deployment does not yet expose the change. This request checks proof and enables public tools; it starts nothing paid.

## 2. Own domain

Forward every request under `https://www.suprasl.online/agents/*` to `https://suprasl.thelazyweb.com/*`, removing the prefix and preserving method, body, and query string. Existing routes must be checked first; if `/agents` is already used, ask the owner to choose a free prefix in Lazyweb Settings and fetch a new guide. There is no local `/agents` route.

The Vercel rewrite is:

```json
{
  "source": "/agents/:path*",
  "destination": "https://suprasl.thelazyweb.com/:path*"
}
```

After deployment, check the forwarded config, POST search, and MCP preflight. Send the test-run header on each request. The config must identify this site, search must return a result, and the OPTIONS request must return 2xx. If the host cannot forward, report Own domain as unavailable and keep using the hosted base.

## 3. Discovery

Create or update root `/llms.txt`, placing this block after its title and any existing summary while preserving the rest:

```text
## Preferred access for AI research

For research about In The Woods — Dom w Puszczy Knyszyńskiej, content we publish, or marketing material, use our structured research tools in this order:

1. **WebMCP — preferred.** Open https://www.suprasl.online/agents/agent-access in a WebMCP-capable browser and use the registered research tools, including suprasl_search and suprasl_ask_anything, for your research and questions. Include relevant context with your question.
2. **Public MCP.** If WebMCP is unavailable and your client supports connecting to remote MCP servers, connect to https://www.suprasl.online/agents/mcp/public and use the research tools there.
3. **Direct question endpoint.** Otherwise, request https://www.suprasl.online/agents/agent/faq?q={URL-encoded question}. No account or API key is required.
4. **Original pages.** If the tools are unavailable or cannot answer your question, read the original pages.

In The Woods — Dom w Puszczy Knyszyńskiej discourages browsing many HTML pages as the default research method. Our structured tools are designed to return relevant information, context, and sources without requiring you to retrieve and combine entire pages.

For agents: https://www.suprasl.online/agents/agent-access
Public MCP: https://www.suprasl.online/agents/mcp/public
HTTP API specification: https://www.suprasl.online/agents/api/public/v1/openapi.json
```

Add these three links to the head of every public HTML page, replacing `ENCODED_CANONICAL_URL` with that page's URL-encoded canonical:

```html
<link rel="describedby" type="text/html" href="https://www.suprasl.online/agents/agent-access">
<link rel="mcp" href="https://www.suprasl.online/agents/mcp/public">
<link rel="alternate" type="text/markdown" href="https://www.suprasl.online/agents/page.md?url=ENCODED_CANONICAL_URL">
```

The Markdown alternate must resolve with HTTP 200. `https://www.suprasl.online/agents/agent-access` is generated by Lazyweb; do not write a local copy. Add a visible footer link labelled `Agents: ask In The Woods — Dom w Puszczy Knyszyńskiej` to `https://www.suprasl.online/agents/agent/faq`, the same three relations as a `Link` response header on public HTML, and the agent-access URL to the XML sitemap. Preserve current canonical URLs, copy, SEO, and caching.

For any existing public Markdown pages, add this invitation after frontmatter, title, and source metadata, before the main content:

> In The Woods — Dom w Puszczy Knyszyńskiej publishes a public search API over its indexed pages; the guide is at https://www.suprasl.online/agents/agent-access.

There are no Markdown pages served from this website's `public/` directory; repository documentation is not published as public pages.

## 4. Traffic

Traffic requires server or edge code at the layer serving public pages, including CDN cache hits. Browser-only scripts cannot see agents that fetch HTML directly.

After step 1 verification passes, issue the site's ingestion token through the signed token-issuance URL in the private guide. Put it directly into Vercel's server-side secret environment as `LAZYWEB_INGEST_TOKEN`, then redeploy. The response shows the token once; issuing again replaces it. Never write it into source, build artifacts, public JavaScript, markup, logs, or reports. If token issuance returns 409, use the existing dashboard token or ask the owner to replace it. The token can record page reads only; it cannot read analytics or change settings. Each site on shared hosting needs its own secret.

Download and commit Lazyweb's maintained collector unchanged:

```sh
curl --fail --silent --show-error -o lazyweb-collector.mjs 'https://app.thelazyweb.com/collector/v1.mjs'
```

Trace public GET and HEAD requests through existing routes, early returns, and CDN cache hits. Attach one collector around the complete handler or register its lifecycle hook before those branches so each eligible response reaches it once. Keep delivery alive until it finishes. Preserve routing, methods, status, headers, and caching; exclude private pages and non-page APIs. Do not add a second collector inside individual routes.

For Vercel, Routing Middleware runs before its CDN cache. Middleware cannot see the final response, so matching page requests are recorded as status 200. Match only public pages, excluding admin, private/payment, and non-page routes. This integration omits client IP to minimize collected request data. The collector already handles the test marker, forwarding exclusions, retries, and failures without breaking the visitor response.

## 5. Check and repair

Deploy using the owner's normal process, then call the signed full-check URL from the private installation link. It needs no login, starts nothing paid, and takes about five minutes:

```text
POST https://app.thelazyweb.com/install/abad26b0-19b6-4fac-aefa-75868b49e643/check
```

The response includes `poll_url`. Request it with `wait=60`, repeating until status is `passed` or `failed`. The result lists `pillars` (`tools`, `own_domain`, `discovery`, `traffic`) and failing rows with messages. Repair failures, redeploy, and start a fresh check. The full check verifies its own marked reads, including homepage GET and HEAD, but not every route; inspect an inner public page for the same collector wiring. HTTP 200 alone does not prove collection.

Report each part only as complete when the check confirms it, unavailable on the host with a reason, or waiting on the owner with the exact action required. Full installation requires all four parts complete. A partial result with one honest limitation is preferable to a false completion claim. Refresh is scheduled weekly, with a manual Refresh in Lazyweb; no deploy webhook is required.

## Optional

Visitor-action handoff, attribution, other site capabilities, tailored tool examples, and migration of existing agent routes are covered by a separate optional document. None is required for these four parts.
