# DeepThink Lab Website

This repository contains the static website for DeepThink Lab at the University
of Michigan.

## Maintainer Notes

Preview locally from the repository root:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`. Use another port if `8000` is unavailable.

⭐ The site is static HTML, CSS, JavaScript, and image assets. CSS changes may
not appear locally because browsers cache stylesheets for faster loading. A hard
refresh forces the browser to reload those files: use `Ctrl+Shift+R` on
Windows/Linux or `Cmd+Shift+R` on macOS.

⭐ Every page loads `styles.css?v=...` and `script.js?v=...`. **After changing
`styles.css` or `script.js`, change that `v=` number on all pages** (today's date is
a good value), for example on macOS:

```sh
sed -i '' -E 's/(styles\.css|script\.js)\?v=[0-9]+/\1?v=20261231/' *.html
```

Visitors' browsers keep each file for up to 10 minutes. Without a new number, a
visitor can get the new page with the old script (or the reverse), and parts of
the page that depend on both can break or disappear.

## X Posts on the Homepage

The "Latest on X" panel next to Recent News shows recent posts from the lab account and
from lab members. Replies are left out, except replies to oneself that continue a thread
(a long text split over several posts): those are folded under the thread's first post.
The lab account's reposts are kept; members' reposts are not. Members' own posts are reviewed by Claude before they appear. A member's
post that the lab account reposted appears once, marked as reposted by the lab, without
review.

- **How it updates:** the `Sync X posts` GitHub Action (`.github/workflows/x-feed.yml`)
  runs once a week, on Mondays. It reads the posts published since the previous run
  through the X API, has Claude review them, and saves the result as `posts.json` on the
  `x-feed` branch. Nothing is committed to `main`. The page reads that file directly, so
  changes appear without a site rebuild. To show a new post sooner, run it by hand (below).
- **Who is followed** (`x-accounts.json`):
  - `x_list`: the URL or ID of an X List. Add or remove members on X. The member list is
    re-read once a month; to apply a change now, run the action by hand with
    "Re-read the X List and accounts now" ticked.
  - `accounts`: usernames (without `@`) followed in addition to the List.
  - `lab_accounts`: accounts run by the lab. Their posts and reposts are shown without
    review.
  - Only add people who have agreed to have their posts shown on the lab website.
- **Review:** each new post from an account not in `lab_accounts` is sent once to Claude
  (`claude-opus-5-5`, prompt in `scripts/fetch_x_feed.py`). It keeps research news,
  career news, and interesting research commentary, and drops personal posts and short
  reactions. A thread is reviewed as a whole, and again when a post is added to it.
  Its decision and reason for each post are printed in the action's log.
  Posts it has not reviewed yet are kept aside and are not shown.
- **Hide one post:** add its ID (the number at the end of the post's URL) to
  `hidden_posts` and push. The action runs right away.
- **Run it by hand:** Actions tab → `Sync X posts` → `Run workflow`.
- **Keys:** two repository secrets (Settings → Secrets and variables → Actions):
  `X_BEARER_TOKEN`, an X API bearer token, and `ANTHROPIC_API_KEY`, a Claude API key.
  Without the X token the action does nothing and the panel stays hidden. Without the
  Claude key only posts by or reposted by `lab_accounts` appear. Both APIs bill per use, so set a monthly
  spending limit in the X Developer Console and in the Claude Console.
- If the feed cannot be loaded, the panel is hidden and the news keeps its full width.

## LinkedIn Posts on the Homepage

The "Latest on LinkedIn" panel below the X panel shows the posts listed in
`linkedin-posts.txt`, newest first, using LinkedIn's own post embeds. LinkedIn does not let
other sites read members' posts, so posts are added by hand:

- **Add a post:** open it on LinkedIn, click `...` → `Copy link to post`, and paste the link
  on a new line of `linkedin-posts.txt`. Only public posts can be shown; add members' posts
  only with their agreement.
- **Height:** an embed cannot tell the page how tall it is, so each one is 650 pixels high
  (laid out 360 pixels wide, and scaled down on narrow screens). If a post is cut off or
  leaves empty space, put a height after its link, separated by a space, such as `... 640`.
- **Remove a post:** delete its line. With no posts listed, the panel is hidden.

