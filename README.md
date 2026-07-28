# DP World Live Events Dashboard

A real-time events dashboard powered by Airtable, displaying live events, upcoming activities, and event categories with a professional DP World branded interface.

## Architecture

### Frontend-Only with Airtable MCP
The dashboard now runs **entirely in the browser** using Claude Code's Airtable MCP connector:

- **No backend server required** — eliminates infrastructure complexity
- **Direct Airtable integration** via MCP — no token exposure in code
- **Live data updates** — fetches latest events on refresh
- **Fallback mock data** — graceful degradation if MCP unavailable

### Data Flow
```
Browser (index.html)
    ↓
Airtable MCP Connector (Claude Code)
    ↓
Airtable API
    ↓
Group Partnerships and Events Base
    ↓
All Events Table (484+ events)
```

## Setup

### Requirements
- **Claude Code** (CLI, Desktop, Web, or IDE extension)
- Airtable account with access to "Group Partnerships and Events" base
- `.env` file for local development (optional, MCP handles auth)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd dp-world-events-dashboard
   ```

2. **Open in Claude Code**
   ```bash
   claude code .
   ```

3. **Run the dashboard**
   - Open `index.html` in Claude Code's integrated browser
   - The dashboard automatically fetches live Airtable data via MCP

### Environment Variables (Optional)
For local development with the backend (deprecated):
```bash
# .env
AIRTABLE_TOKEN=your_pat_token_here
PORT=3000
NODE_ENV=development
```

## Features

- **Live Event Tracking** — real-time status updates
- **Event Categories** — filter by sports, conferences, internal events
- **Regional Distribution** — view events by region (APAC, EUR, AMR, GCC, Africa, HO)
- **Task Management** — see task completion status per event
- **Event Details** — comprehensive event information and summaries
- **Auto-refresh** — manual refresh button to pull latest data

## Data Source

**Base:** Group Partnerships and Events  
**Table:** All Events  
**Total Records:** 484+ events  
**Update Frequency:** Real-time via Airtable

## Deployment

### Claude Code (Local Development)
- Open `index.html` in Claude Code browser
- Full MCP integration, live Airtable data
- Best for development and testing

### GitHub Pages (Static)
- Push to GitHub and enable Pages
- **Note:** MCP unavailable in static hosting
- Falls back to embedded mock data
- To enable live data on GitHub Pages, you need to:
  1. Deploy a backend server with Airtable API credentials
  2. Update `index.html` API endpoint to your server URL

## File Structure

```
├── index.html           # Main dashboard (now MCP-ready)
├── package.json         # Dependencies (backend optional)
├── server.js           # Backend API (deprecated, optional)
├── .env                # Local credentials (ignored by git)
├── .env.example        # Environment template
├── .gitignore          # Protects .env and sensitive files
└── README.md           # This file
```

## API Changes

**Old approach:** Frontend → Backend Server → Airtable REST API  
**New approach:** Frontend → Airtable MCP (Claude Code) → Airtable API

### Benefits
- ✅ No token management in backend
- ✅ Simpler architecture (no server)
- ✅ Automatic authentication via Claude Code
- ✅ Better security (credentials handled by MCP)

## Troubleshooting

### Dashboard shows "Using embedded mock data"
- **Cause:** MCP unavailable or Airtable connection failed
- **Solution:** 
  1. Verify Airtable MCP is enabled in Claude Code
  2. Check browser console for detailed error
  3. Ensure Airtable account has access to the base

### Events not updating
- Click the **↻ Refresh** button to manually fetch latest data
- Check that you're running in Claude Code environment

### Want to use the backend server?
- Ensure `.env` has a valid `AIRTABLE_TOKEN` with proper scopes
- Run: `npm start`
- Update `index.html` API endpoint to `http://localhost:3000/api/events`

## Contributing

When adding features:
- Keep the dashboard focused on real-time event visibility
- Test changes in Claude Code before deploying
- Update mock data in `index.html` if base schema changes
- Document new Airtable fields in code comments

## Security

- ✅ Airtable token not in frontend code
- ✅ `.env` protected by `.gitignore`
- ✅ MCP handles authentication automatically
- ✅ No sensitive credentials in git history

---

**Last Updated:** July 28, 2026  
**Data Source:** Airtable Group Partnerships and Events Base  
**Dashboard Version:** 2.0 (MCP Architecture)
