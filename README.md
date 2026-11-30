# Classroom apps

Browser apps for English lessons (grade 2, Family and Friends 2). No build step, no installation.

**For lessons, open `menu.html`.**

## What is where

| Path | What it is |
|---|---|
| `index.html` | Public teacher portfolio (the website home page) |
| `menu.html` | Lesson menu |
| `apps.js` | The list of apps and menu sections |
| `apps/` | One folder per app |
| `shared/` | Files used by more than one app |
| `archive/` | Old apps and drafts, not in the menu |
| `docs/` | Notes |
| `_sources/` | Original pictures. Not in git and not on the website, so back it up separately |

`shared/roster.js` holds the student list. Git ignores it, so back it up separately too.

## Rules

1. One app, one folder in `apps/`.
2. The main file of an app is `index.html`.
3. New folder and file names: English, lowercase, words joined with `-`.
4. Pictures, sounds and fonts go in `images/`, `audio/` and `fonts/` inside the app.
5. When words or questions are separated from an app's code, they go in `data.js`.
6. `shared/` is only for files that at least two apps need.
7. A new app is a new folder plus one entry in `apps.js`. No app files in the root folder.
8. Every app page ends with the Menu button:
   `<script src="../../shared/menu-button.js"></script>`
9. Text inside the apps is in English.

## Publishing

A push to `main` publishes the whole repository to GitHub Pages. Everything committed becomes public.

## Preview

`.claude/launch.json` has one server, `classroom`, which serves this folder on port 5550.
