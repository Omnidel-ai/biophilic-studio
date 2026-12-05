# Vercel Deployment Report — Biophilic Studio

**Date:** 2026-12-05  
**Project name:** `biophilic-studio`  
**Project ID:** `prj_lLXoZtPxF0CnUvFCSkN3thjwJJg7`  
**Team / org ID:** `team_3A4nkkZEPYDdUBmhr4YJ7W2M`  
**Production URL:** https://biophilic-studio.vercel.app/  
**Production branch:** `main`

## Pre-release production observation

- Homepage HTTP **200**
- Pre-release `sitemap.xml` contained **homepage only** (expected before merge)
- Local `.vercel/project.json` confirms project linkage

## Access status

| Action | Status |
|--------|--------|
| Read public production URL | COMPLETED |
| Local project link discovery | COMPLETED |
| Vercel MCP team grant for production org | OWNER ACTION REQUIRED (consent link issued) |
| Record prior production deployment ID via API | BLOCKED until team grant |
| Preview deploy via GitHub PR | Pending PR |
| Production deploy after merge | Via existing Git integration (do not create new project) |

## Rules followed

- No new Vercel project
- No unnecessary duplicate production deploy
- Rollback path: promote previous Ready deployment if merge introduces regression
