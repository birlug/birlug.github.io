# BirLUG website

Persian (RTL) Hugo site for the Birjand Linux user group. Static output on GitHub Pages at https://birlug.ir/. Photos live in a separate repository, birlug/media.

## Setup and checks

Clone https://github.com/birlug/media.git next to this repository as `../birlug-media`; the build needs it. First-time setup is in [README.md](README.md#run). CI pins Hugo 0.167.0, so test with that version when you can.

Run these before calling a change done. `content.py` must run before Hugo:

```sh
npm run icons
python tools/content.py
hugo --gc --minify --panicOnWarning --cleanDestinationDir
python tools/check_site.py public
```

A passing build does not prove a page looks right. For layout changes, also look at it in a browser at phone and desktop width.

## Read first

| When changing | Read |
|---|---|
| Colors, type, layout, components | [DESIGN.md](DESIGN.md) |
| Photos, posters, old image URLs | [README.md: media](README.md#media-ownership--git-cache) |
| Icons | [README.md: icons](README.md#icons) |
| Scripts, announcements | [tools/README.md](tools/README.md) |
| Architecture and why | [SYSTEM-DESIGN.md, section 14](SYSTEM-DESIGN.md#14-implemented-static-system--2026-10-11). Earlier sections include proposals that were never built, such as the API and database. |

## Rules

- **Never commit event photos or posters here.** Files in `assets/events/` do not appear on the site. Put originals in `../birlug-media/originals/events/images/<slug>/` or `poster/<slug>/`, then run `python3 ../birlug-media/tools/build.py --site .`. Publish the media repository before this one. Never commit its `originals/`.
- **Do not hand-edit generated files:** `data/media.json`, `data/events.json`, `assets/icons/ui.svg`, `calendar.ics` files.
- **Do not recompress or crop challenge files** in `static/challenge/`. Some hide data in their pixels.
- **Do not rewrite published Persian text** unless asked.
- **Keep public URLs working**, including old `/events/...` image paths. A session is identified by its folder name, not `eventNumber`.
- Event dates are Jalali and times are Asia/Tehran. `date` is the publish date; a future `date` hides the session.
- The site also runs under a subpath on forks. Build links with `relURL`, `absURL` or `.RelPermalink`, and check physical `left`/`right` CSS in RTL.

## Add a session

Create `content/events/<slug>/info.md` from a recent session; add `gallery.md` beside it when there are photos. `eventDate` and `startTime` are required.

Optional fields:

- `registerLink`: shows the registration button while the session is upcoming.
- `registerDeadline: "1405-10-10 17:00"`: Jalali date and time, in quotes. The button disappears after it.
- `paid: true`: shows the cost badge and stops the announcement saying registration is free.
- `lat`, `lng`: show the map link.
- `skin: <name>`: gives a special session its own look. Session 49 (`cookie`) is the example.

A skin needs exactly these files, and nothing outside them should change for one session:

- `layouts/partials/skins/<name>.html` (replaces the page header)
- `assets/css/skin-<name>.css` and `assets/js/skin-<name>.js` (not in subfolders; the site check fails on them)
- images in `static/skins/<name>/`

Respect reduced motion, and keep the page usable without JavaScript.

## Ask the owner first

- Pushing, merging or deploying. A push to `master` publishes the site, and a push to birlug/media `main` publishes photos.
- Running `tools/notify.sh` without `--dry-run`, or the Broadcast workflow. Both send real messages, including in test mode.
- Rewriting Git history.

Never invent event facts such as speakers, prices, links or locations. Leave them out and ask.
