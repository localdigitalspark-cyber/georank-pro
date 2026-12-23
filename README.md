# GeoRank Pro — Local SEO Grid & Audit Engine

Production-grade Local SEO Geo-Grid Rank Tracker, Automated Volatility Monitor, AI Prospecting Audit Engine, and MCP Agent Server.

**Live Production:** [https://georank-pro.onrender.com](https://georank-pro.onrender.com)

---

## Core Capabilities

- **Geodesic Geo-Grid Rank Tracking (`3x3`, `5x5`, `7x7`, `9x9`)**
  - **Live SERP Mode:** Powered by DataForSEO Google Maps Live Advanced API (`POST /api/scan`), matching target businesses by Place ID, CID, domain, or fuzzy name. Handles `40102` ("No Search Results") edge pins gracefully as unranked (`>20`).
  - **Mock Mode:** Deterministic geodesic proximity-decay simulator for fast testing without spending API credits.
- **Automated Scheduled Rank Tracker & Volatility Alerts**
  - Background `node-cron` scheduler (`src/server/scheduler/rank-tracker.ts`) supporting `daily`, `weekly`, `bi-weekly`, and `monthly` tracking frequencies.
  - Sequential ranking delta engine (`▲ +1.8`, `▼ -0.6`, `● 0.0`) with Win/Loss alerts for Google 3-Pack entries, exits, and rank drops.
- **Keyword Discovery & Inline Management**
  - AI-powered local keyword discovery (`POST /api/keywords/discover`) with estimated monthly search volume, CPC, buyer intent, and 3-Pack difficulty.
  - Trade-matched keyword seeding plus inline add, rename/edit, delete, and instant re-scan controls.
- **Tiered Client Audit Reports (`/reports/:scanId`)**
  - **Lite Geo-Grid Teaser (`?tier=lite`):** Geo-grid rank map, competitor positions, local keyword volumes, and a conversion gate.
  - **Full Growth Audit (`?tier=full`):** Adds 5-pillar omnichannel revenue leakage modeling, revenue recovery sliders, and a 4-phase action plan.
- **Localized Landing Page Builder & Lead Webhooks**
  - Generates semantic HTML pages with `schema.org/LocalBusiness` JSON-LD markup and dispatches leads to GoHighLevel, Zapier, or Make.com webhooks.
- **Model Context Protocol (MCP) & Agentic REST API**
  - Built-in MCP server (`georank-pro-agent`) supporting both **SSE/HTTP** and **Stdio** transports, plus mirroring `/api/v1/agent/*` REST endpoints.

---

## Tech Stack

- **Frontend:** React 19, Vite 8, Tailwind CSS v4, Leaflet / `react-leaflet`, Lucide Icons
- **Backend:** Node.js (`>=20.19.0`), Express 4, TypeScript (`tsx`), `node-cron`, Zod
- **AI & Data APIs:** Google Gemini (`@google/genai`), DataForSEO Google Maps Live Advanced API, Google Places / OpenStreetMap Nominatim
- **Agent Protocol:** `@modelcontextprotocol/sdk` (SSE + Stdio)

---

## Quick Start (Local Development)

1. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Configure environment variables** in `.env`:
   ```env
   PORT=3000
   GEMINI_API_KEY=your_gemini_api_key
   DATAFORSEO_LOGIN=your_dataforseo_login
   DATAFORSEO_PASSWORD=your_dataforseo_password
   GOOGLE_PLACES_API_KEY=your_google_places_key   # optional
   AGENT_API_KEY=your_agent_secret_key            # optional, secures MCP & /api/v1/agent/*
   ```

3. **Run the dev server** (Express API + Vite middleware):
   ```bash
   npm run dev
   ```

4. **Typecheck & Production Build:**
   ```bash
   npm run lint
   npm run build
   npm start
   ```

---

## MCP (Model Context Protocol) Capabilities

GeoRank Pro exposes a full MCP server named **`georank-pro-agent`** (`src/mcp/server.ts`) with **6 registered tools**:

| Tool Name | Description |
| :--- | :--- |
| `resolve_business` | Resolves a business query & town/postcode to name, lat/lng, address, inferred keyword, and Place ID. |
| `run_geogrid_scan` | Generates an equidistant geodesic grid (`3x3`–`9x9`), queries SERP (live or mock), and computes rank KPIs. |
| `generate_prospecting_audit` | Generates an executive summary, missed revenue estimate, 4-pillar action plan, and outreach pitch via Gemini (with deterministic fallback). |
| `create_shareable_report` | Persists a scan and audit to the scan store and returns the `scanId` and public share URL. |
| `build_localized_landing_pages` | Generates responsive HTML service-area pages with `LocalBusiness` JSON-LD schema and FAQs. |
| `push_lead_to_webhook` | Sends a JSON POST payload to GoHighLevel, Zapier, or Make.com webhook URLs. |

### 1. Remote SSE / HTTP Transport
Mounted directly on the Express server (`server.ts`):
- `GET /sse` — Establishes the MCP Server-Sent Events stream.
- `POST /messages?sessionId=<id>` — Receives JSON-RPC messages from remote MCP clients.

### 2. Local Stdio Transport
Run locally for Claude Desktop, Cursor, or Gemini CLI via `src/mcp/cli-launcher.ts`:

```json
{
  "mcpServers": {
    "georank-pro": {
      "command": "node",
      "args": [
        "./node_modules/tsx/dist/cli.mjs",
        "src/mcp/cli-launcher.ts"
      ]
    }
  }
}
```

### 3. Authentication
If `AGENT_API_KEY` is set in `.env`, all MCP endpoints (`/sse`, `/messages`) and `/api/v1/agent/*` routes require authentication via one of:
- `Authorization: Bearer <AGENT_API_KEY>`
- `x-api-key: <AGENT_API_KEY>`
- `?apiKey=<AGENT_API_KEY>`

---

## Key API Endpoints

| Group | Endpoints |
| :--- | :--- |
| **Health & Status** | `GET /api/health`, `GET /api/serp/status`, `GET /api/engine-tests` |
| **Businesses & Tracking** | `GET/POST /api/businesses`, `PATCH/DELETE /api/businesses/:id`, `POST /api/businesses/:id/tracking`, `GET /api/tracking/status`, `POST /api/tracking/run-now`, `GET /api/tracking/alerts` |
| **Geo-Grid & Scans** | `POST /api/scan`, `POST /api/scans/save`, `GET /api/scans`, `GET /api/scans/:scanId` |
| **AI & Keywords** | `POST /api/generate-audit-pitch`, `POST /api/keywords/discover` |
| **Agentic REST (v1)** | `GET /api/v1/agent/tools`, `POST /api/v1/agent/resolve`, `/scan`, `/audit`, `/create-report`, `/export-pages`, `/webhook-dispatch` |
| **MCP** | `GET /sse`, `POST /messages` |
