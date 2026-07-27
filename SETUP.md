# DP World Events Dashboard - Setup Guide

## Overview
The dashboard dynamically fetches event data from Airtable and displays it in a live, filterable interface. Users can click the **Refresh** button to fetch the latest data from Airtable.

## Current Setup (Development)

### How It Works
1. **Direct Airtable API**: The dashboard fetches data directly from Airtable using your Personal Access Token (PAT)
2. **Data Organization**: Events are automatically categorized as:
   - **Live**: Events happening today or currently in progress
   - **Next 7 Days**: Upcoming events within the next week
   - **Next 30 Days**: Events coming up within the next month
   - **Just Ended**: Events completed in the last 7 days
3. **Real-time Refresh**: Click the "↻ Refresh" button to fetch the latest data and update timestamps

### Current Limitations (Development)
⚠️ **Security Note**: Your Airtable token is embedded in the client-side code (visible in browser). This is **NOT recommended for production** because:
- Anyone who views the page source can see your token
- Your token provides full access to your Airtable base
- There's no way to revoke access at the application level

---

## Production Setup (Recommended)

### Option 1: Deploy Backend Server (Best Security)

#### Step 1: Deploy to Vercel (Easiest)

1. **Create a Vercel account** at https://vercel.com
2. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

3. **Create a backend folder**:
   ```bash
   mkdir api
   cd api
   touch events.js
   ```

4. **Add `api/events.js`**:
   ```javascript
   export default async function handler(req, res) {
     if (req.method !== 'GET') {
       return res.status(405).json({ error: 'Method not allowed' });
     }

     const AIRTABLE_TOKEN = process.env.AIRTABLE_TOKEN;
     const BASE_ID = 'app1jhQkhElUPClFm';
     const TABLE_ID = 'tblFXpSOrEWAYnf9h';

     try {
       const url = `https://api.airtable.com/v2/bases/${BASE_ID}/tables/${TABLE_ID}/records`;
       const response = await fetch(url, {
         headers: { 'Authorization': `Bearer ${AIRTABLE_TOKEN}` }
       });

       if (!response.ok) {
         return res.status(response.status).json({ error: 'Airtable error' });
       }

       const data = await response.json();
       res.json(data);
     } catch (error) {
       res.status(500).json({ error: 'Server error' });
     }
   }
   ```

5. **Deploy**:
   ```bash
   cd ..
   vercel
   ```

6. **Add environment variable**:
   - Go to Vercel dashboard > Project settings > Environment Variables
   - Add `AIRTABLE_TOKEN` = your PAT
   - Redeploy

7. **Update dashboard** to use: `https://your-vercel-domain.vercel.app/api/events`

---

#### Step 2: Deploy to Railway/Fly.io (Alternative)

**Railway (simplest)**:
1. Push code to GitHub
2. Connect GitHub repo to https://railway.app
3. Add `AIRTABLE_TOKEN` environment variable
4. Railway auto-deploys

**Fly.io**:
1. Install `flyctl`
2. Run `fly launch`
3. Set `AIRTABLE_TOKEN` secret
4. Run `fly deploy`

---

### Option 2: Run Locally (Development/Testing)

1. **Install Node.js** (if not already installed)

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the server**:
   ```bash
   npm start
   ```
   Server runs on `http://localhost:3000`

4. **Update dashboard config** to use:
   ```javascript
   const API_ENDPOINT = 'http://localhost:3000/api/events';
   ```

5. **Test**: Visit `http://localhost:3000/api/events` in your browser to verify it works

---

## Dashboard Configuration

### Current Direct API Mode
Edit `index.html` or `dp-world-events-dashboard.html`:

```javascript
const AIRTABLE_CONFIG = {
  baseId: 'app1jhQkhElUPClFm',
  tableId: 'tblFXpSOrEWAYnf9h',
  token: 'patARzxV4L9Qmf.dd9e7e...' // Direct token (dev only)
};
```

### Switch to Backend Mode
Replace `fetchAirtableData()` function:

```javascript
async function fetchAirtableData() {
  const API_ENDPOINT = 'https://your-backend.vercel.app/api/events';
  
  try {
    const response = await fetch(API_ENDPOINT);
    if (!response.ok) throw new Error(`API error: ${response.status}`);
    const json = await response.json();
    return json.records || [];
  } catch (error) {
    console.error('Failed to fetch:', error);
    return [];
  }
}
```

---

## Features

✅ **Real-time Data**: Fetches from Airtable on demand  
✅ **Auto-categorization**: Events automatically sorted by date  
✅ **Live Refresh**: Click button to get latest data  
✅ **Timestamp Updates**: "Data as of" shows exact refresh time  
✅ **Responsive**: Works on mobile, tablet, desktop  
✅ **Filter Support**: Filter by category, region, event type  
✅ **Task Tracking**: Shows task completion percentages  

---

## Troubleshooting

### CORS Errors
If you see `CORS blocked` errors in console:
- Use the backend proxy method (recommended)
- Backend handles CORS properly

### Token Expired
If requests return 401 Unauthorized:
- Generate a new Personal Access Token in Airtable
- Update `AIRTABLE_TOKEN` in backend environment

### No Data Showing
1. Check browser console for errors (F12)
2. Verify Airtable base and table IDs are correct
3. Test API endpoint directly in browser
4. Ensure token has read access to "All Events" table

---

## Field Mapping

The dashboard expects these Airtable fields:

| Dashboard | Airtable Field |
|-----------|---|
| Title | Event Title |
| Start Date | Start Date |
| End Date | End Date |
| Location | Location(City, Country, Venue) |
| Category | Category |
| Region | Region (Region Leading the Event) |
| Summary | Summary (Brief About the Event) |
| Status | Status |
| Lead | Pillar / Regional Project Lead |
| Leadership | Leadership from DP World attending |
| Tasks | Task's Completed / Task's Pending / Delayed Task's |

---

## Next Steps

1. **Test locally** with current setup
2. **Deploy backend** to Vercel/Railway for production
3. **Update token** to backend environment variable
4. **Remove token** from client-side code
5. **Monitor** Airtable API usage (free tier: 5 req/sec)
