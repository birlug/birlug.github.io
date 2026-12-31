# tools

Small scripts for building and announcing this website. They were written with AI, only for this purpose. They are not a general library and are not part of the published site.

Run them from the repository root.

| File | What it does | When it runs |
|---|---|---|
| `content.py` | Reads session dates and makes `data/events.json` and the calendar files | Every site build, before Hugo |
| `check_site.py` | Checks the built site for broken links, missing images and other mistakes | Every site build, after Hugo |
| `build-icons.mjs` | Collects the icons we use into one file | Every site build (`npm run icons`) |
| `template.py` | Writes the announcement text and finds the poster address | Used by `notify.sh` |
| `notify.sh` | Sends the announcement to Telegram and Mastodon | By hand, from the Broadcast workflow |
| `check_remote_media.py` | Checks that every photo loads from the media site (slow) | By hand |
| `fonts.py` | Makes the smaller font files | By hand, only when fonts change |
| `requirements.txt` | Python packages the scripts need | - |

Preview an announcement without sending it:

```sh
EVENT=49 bash tools/notify.sh --dry-run
```

Without `--dry-run`, `notify.sh` sends real messages.

Photo scripts live in the separate [birlug/media](https://github.com/birlug/media) repository.
