---
title: "Repeatable Docker, GitHub Actions, and Vercel deploys for small teams"
date: "2026-11-28"
summary: "Practical deployment habits that keep multi-service apps and static sites predictable without turning small teams into full-time platform operators."
category: "Infrastructure"
draft: false
---

Small teams rarely fail because they lack Kubernetes clusters. They lose time because staging drifts from production, secrets live in someone's local `.env` file, and nobody is sure which commit is actually running.

Across our client builds and internal tools, a few simple habits eliminate most of that friction.

## 1. Keep every PR verifiable before merge

For Next.js and static-first sites, every pull request should build and deploy an isolated preview URL automatically. Reviewing a real preview link catches layout regressions, broken images, and copy mistakes before they ever touch `main`.

Pair that with a small Playwright smoke test that checks core routes at desktop and mobile viewports for horizontal overflow — it takes under 30 seconds and prevents entire classes of responsive bugs.

## 2. Separate build-time and runtime boundaries

When running multi-service backends (for example, a Next.js frontend talking to NestJS and FastAPI services behind Nginx on EC2), Docker Compose gives small teams predictable parity between local testing and host deployment:

- Pin base image versions explicitly.
- Keep secrets in CI/CD secret stores or host environment files outside Git.
- Route external traffic through a single reverse proxy with clear TLS termination.

## 3. Treat rollback as a first-class path

Whether deploying to Vercel or an EC2 host, the fastest recovery from a bad release is knowing you can revert a commit or switch to the previous image tag in under two minutes. Simplicity is a reliability feature.
