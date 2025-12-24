# Deploying KhetSujhav on Render

This guide explains how to deploy your **KhetSujhav** "Smart Crop Advisory System" for free using [Render](https://render.com/).

## Prerequisites

- A GitHub account.
- The project code pushed to a GitHub repository.

## Step 1: Push Code to GitHub

**Done!** Your code has been successfully pushed to:
`https://github.com/stym0web0dev/khetsujhavv.git`

## Step 2: Create a Web Service on Render

1. Log in to your [Render Dashboard](https://dashboard.render.com/).
2. Click **New +** and select **Web Service**.
3. Connect your GitHub account and select the **`khetsujhavv`** repository.
4. Configure the service:
   - **Name**: `khetsujhav-live` (or any unique name)
   - **Region**: Singapore (recommended)
   - **Branch**: `main`
   - **Root Directory**: `.` (leave empty)
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Instance Type**: `Free`

5. Click **Create Web Service**.

## Important Notes

### 1. Database Persistence
The application uses a local JSON file (`data/db.json`) as a database. On free hosting platforms like Render:
- **Data Risk**: The disk is ephemeral. Every time you redeploy or the server restarts (which happens automatically on free tiers), any new users or data added **will be lost** and reset to the original `db.json`.
- **Solution**: For a persistent demo, consider connecting to a free MongoDB Atlas cluster. For a simple showcase, the current setup is fine, but be aware of the reset.

### 2. Environment Variables
If you use any API keys (like OpenWeatherMap) stored in `.env`, you must add them in the Render dashboard under **Environment**:
- Key: `OPENWEATHER_API_KEY`
- Value: `your_actual_api_key`

## Verification
Once deployed, Render will provide a URL (e.g., `https://khetsujhav-live.onrender.com`). Visit this URL to see your live application.
