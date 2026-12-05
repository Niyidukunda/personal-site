---
title: "Building a timed exam simulator with server-side marking"
date: "2026-12-04"
summary: "How we built DelegateIT Practice — preserving authentic multi-column assessment layouts, pause/resume timers, and server-side marking."
category: "Product Engineering"
draft: false
---

Most online study tools reduce every subject to multiple-choice quizzes. That is quick to build, but it does not prepare students for real examinations where marks depend on structuring multi-step tables, calculations, and written responses under time pressure.

We built [DelegateIT Practice](https://practice.delegateit.live) to mirror authentic assessment mechanics across subjects and institutions while keeping the interface fast on mobile and desktop.

## Keeping solutions off the client

A common pitfall in browser-based practice apps is shipping the answer key inside the frontend bundle. Anyone opening DevTools can inspect the network response or JavaScript source and read every solution.

In DelegateIT Practice, the question bank is divided cleanly:

- **Public definitions** describe the scenario, table structure, and options without any answers or worked explanations.
- **Server-only grading** runs inside Vercel serverless functions (`api/practice.mjs`) that read the private server bank, mark submitted fields, and persist attempt state in Supabase.
- **Guest preview** serves only the starter questions through a dedicated preview endpoint, returning `404` for any direct request to raw bank files.

## Supporting structured assessment layouts

Instead of forcing every question into one generic form, the simulator supports multiple structured response layouts:

1. Multi-column schedules with selectable headers
2. Structured ledger and balance tables with calculated totals
3. Financial and analytical statement layouts
4. Step-by-step disposal and working schedules
5. Equation and impact tables

Numeric inputs use tabular numerals (`font-variant-numeric: tabular-nums`) and mobile-friendly `16px` sizing so students on phones do not get hit by unexpected browser zoom mid-attempt.

## Pause, resume, and focused attempts

Students often study in fragments between work and lectures. When a student exits an attempt, the server records the remaining seconds so they can resume later without losing progress. During an active attempt or result review, site navigation and footer clutter are hidden so the screen stays focused on the paper.
