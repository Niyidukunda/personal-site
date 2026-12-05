# Automated Publishing Guide (Make.com + Git)

`delitweb.com` uses a **Git-backed Markdown publishing engine** (`content/writing/*.md`). Every `.md` file committed to `content/writing/` is automatically parsed at build time by `src/lib/writing.ts` and deployed by `.github/workflows/vercel-deploy.yml`.

The `/writing` page works as a **social + newsfeed combo**:
- **`type: "update"`** renders inline in the feed like a short studio dispatch (with optional cover image and external link preview).
- **`type: "article"`** renders as a featured editorial card linking to `/writing/<slug>`.

---

## 1. Post File Format

Create a file named `content/writing/<slug>.md` (for example `content/writing/2026-12-06-new-release.md`):

```markdown
---
type: "update"
title: "Short dispatch or article title"
date: "2026-12-06"
summary: "One or two plain-English sentences for the feed card and SEO description."
category: "Shipping"
coverImage: "/images/projects/delegateit-practice.png"
externalUrl: "https://practice.delegateit.live"
externalLabel: "practice.delegateit.live — UNISA Exam Simulator"
draft: false
---

Your Markdown content starts here...
```

### Frontmatter Fields
| Field | Required | Notes |
|---|---|---|
| `type` | Optional | `"article"` (default, links to `/writing/<slug>`) or `"update"` (renders inline in feed) |
| `title` | Yes | Headline rendered in `Newsreader` |
| `date` | Yes | `YYYY-MM-DD` (used for sorting newest first) |
| `summary` | Yes | Short excerpt for feed cards and OpenGraph |
| `category` | Optional | Defaults to `"Engineering"` (e.g. `Shipping`, `Design`, `Product Engineering`, `Studio Notes`, `Infrastructure`) |
| `author` / `handle` | Optional | Defaults to `"Fidele Niyidukunda"` / `"@delitweb"` |
| `coverImage` | Optional | Path under `/images/...` (e.g. from your Canva cover template) |
| `externalUrl` / `externalLabel` | Optional | Link preview card inside `type: "update"` dispatches |
| `draft` | Optional | Set `true` to hide in production while still previewable locally |

Files starting with `_` (such as `content/writing/_template.md`) are always ignored.

---

## 2. Connecting Make.com

In Make.com, add a **GitHub** module (or **HTTP → Make a request** to the GitHub REST API):

- **Option A — Direct Publish to `main`**:
  - Module: `GitHub -> Create or Update a File`
  - Repository: `Niyidukunda/personal-site`
  - Branch: `main`
  - File path: `content/writing/{{slug}}.md`
  - File content: YAML frontmatter + Markdown body (Base64-encoded if using raw HTTP `PUT /repos/Niyidukunda/personal-site/contents/content/writing/{{slug}}.md`)
  - Commit message: `Publish post: {{title}}`
  - Result: `.github/workflows/vercel-deploy.yml` runs automatically and publishes to `https://delitweb.com/writing`.

- **Option B — Draft / Review via Pull Request (Recommended for AI-assisted drafts)**:
  - Have Make.com commit to a branch (e.g. `writing/{{slug}}`) or set `draft: true`, then open a PR to `main`.
  - GitHub Actions automatically builds a **Vercel Preview URL** and posts it on the PR so you can review and edit before merging.
