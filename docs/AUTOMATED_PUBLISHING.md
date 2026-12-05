# Automated Publishing Guide (Make.com + Git)

`delitweb.com` uses a **Git-backed Markdown publishing engine** (`content/writing/*.md`). Every `.md` file committed to `content/writing/` is automatically parsed at build time by `src/lib/writing.ts` and deployed by `.github/workflows/vercel-deploy.yml`.

This means **Make.com** (or any webhook/automation) can publish or stage articles without a separate CMS database.

---

## 1. Article File Format

Create a file named `content/writing/<slug>.md` (for example `content/writing/my-new-post.md`):

```markdown
---
title: "Your Article Title"
date: "2026-12-05"
summary: "One or two plain-English sentences for the article card and SEO description."
category: "Engineering"
draft: false
---

Your Markdown content starts here...
```

### Frontmatter Fields
| Field | Required | Notes |
|---|---|---|
| `title` | Yes | Headline rendered in `Newsreader` |
| `date` | Yes | `YYYY-MM-DD` (used for sorting newest first) |
| `summary` | Yes | Short excerpt for `/writing`, `/`, and OpenGraph |
| `category` | Optional | Defaults to `"Engineering"` (e.g. `Product Engineering`, `Studio Notes`, `Infrastructure`) |
| `readingTime` | Optional | Auto-calculated from word count if omitted |
| `coverImage` | Optional | Path under `/images/...` (e.g. from your Canva cover template) |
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
  - Commit message: `Publish article: {{title}}`
  - Result: `.github/workflows/vercel-deploy.yml` runs automatically and publishes to `https://delitweb.com/writing/{{slug}}`.

- **Option B — Draft / Review via Pull Request (Recommended for AI-assisted drafts)**:
  - Have Make.com commit to a branch (e.g. `writing/{{slug}}`) or set `draft: true`, then open a PR to `main`.
  - GitHub Actions automatically builds a **Vercel Preview URL** and posts it on the PR so you can review and edit before merging.
