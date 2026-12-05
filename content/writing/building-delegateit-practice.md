---
title: "Building a timed UNISA exam simulator with server-side marking"
date: "2026-12-04"
summary: "How we built DelegateIT Practice for FAC1502 accounting students — preserving authentic journal and ledger tables, pause/resume timers, and server-side marking."
category: "Product Engineering"
draft: false
---

Most online study tools for accounting reduce everything to multiple-choice quizzes. That is quick to build, but it does not prepare students for a real UNISA FAC1502 paper where marks depend on structuring journals, ledgers, reconciliations, and financial statements accurately under time pressure.

We built [DelegateIT Practice](https://practice.delegateit.live) to mirror the actual exam mechanics while keeping the interface calm and fast on mobile and desktop.

## Keeping solutions off the client

A common pitfall in browser-based practice apps is shipping the answer key inside the frontend bundle. Anyone opening DevTools can inspect the network response or JavaScript source and read every solution.

In DelegateIT Practice, the question bank is divided cleanly:

- **Public definitions** describe the scenario, table structure, and dropdown options without any answers or worked explanations.
- **Server-only grading** runs inside Vercel serverless functions (`api/practice.mjs`) that read the private server bank, mark submitted fields, and persist attempt state in Supabase.
- **Guest preview** serves only the starter questions through a dedicated preview endpoint, returning `404` for any direct request to raw bank files.

## Designing for real accounting layouts

Instead of forcing every question into one generic form, the simulator supports five distinct response layouts:

1. Subsidiary journals with selectable column headers
2. General ledger and reconciliation tables with balanced totals
3. Statement of profit or loss and financial position tables
4. Asset disposal and realisation schedules
5. Accounting equation impact tables

Each numeric input uses tabular numerals (`font-variant-numeric: tabular-nums`) and mobile-friendly `16px` input sizing so students on phones do not get hit by unexpected browser zoom mid-exam.

## Pause, resume, and focused attempts

Real students study in fragments between work and lectures. When a student exits an attempt, the server records the remaining seconds so they can resume later without losing progress. During an active attempt or result review, site navigation and footer clutter are hidden so the screen stays focused on the paper.

What started as a focused tool for FAC1502 now serves as a reusable blueprint for structured, server-marked exam simulators.
