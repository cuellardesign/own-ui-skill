<h1 align="center">own-ui-skill</h1>
<p align="center"><b>Turn your real UI/UX decisions into your own AI design skill, and test it blind.</b></p>
<p align="center">English · <a href="README.es.md">Español</a></p>

![Without skill vs With own UI skill — Horno de Cal](docs/ab-business.webp)

<sub>One of the three fictional briefs from the blind A/B test: same prompt, same model, same photos, separate chats.</sub>

Words like "clean", "modern" or "minimal" mean nothing to an AI. Ask for a good-looking website with those words and
you get the same template everyone else gets.

**own-ui-skill** is a skill and starter template for UI/UX designers (websites, dashboards and tools). Install it in
Claude Code, Antigravity or Cursor, tell it to help you build your own UI skill, and it interviews you in five steps:
it pulls real decisions from your work, writes a short technical contract, and tests the result blind against the bare
model.

## The blind test (3 fictional briefs, 3–0)

Before sharing this method, I built my own UI skill from real project decisions and tested it blind on three invented
briefs — no personal projects, no client data, no hints until all three picks were made.

![Without skill vs With own UI skill — Tono](docs/ab-tool.webp)

![Without skill vs With own UI skill — Alba Asesoría](docs/ab-redesign.webp)

Even after winning 3–0, looking closely at the winners caught four real problems: cloning the button layout from one of
my own apps, repeating a phone number and stats on the same screen, falling back to the same dark hero twice, and
cropping out the bread on mobile. Step 5 fixes only what failed.

## Try it

1. **[Download the ZIP](../../archive/refs/heads/main.zip)** or clone the repo:
   ```bash
   git clone https://github.com/cuellardesign/own-ui-skill
   ```
2. Copy the `own-ui-skill` folder into your agent's skills folder:
   - **Claude Code:** `~/.claude/skills/own-ui-skill/`
   - **Antigravity:** `~/.gemini/config/skills/own-ui-skill/`
   - **Cursor / Codex / others:** drop `SKILL.md` and its folders into your skills path.
3. Open a new chat and ask:
   > Use `own-ui-skill` to help me build my own UI/UX design skill. Do Step 1 only and wait for my OK.

Prefer to write it by hand? Copy [`template/`](template/), rename it (for example `studio-ui/`), and fill
`decisions.md` first.

## How it works

Five steps, stopping for your OK after each one:

1. **Extract real decisions and your stack.** Short rounds with concrete choices between opposite directions (no vague
   adjectives allowed), references you like and dislike, and the CSS stack you actually use. Works with notes,
   screenshots, or starting from scratch.
2. **Merge and resolve contradictions.** Group rules that say the same thing and settle every contradiction one by one
   (for example: filled pill buttons rejected on an editorial site, approved in a desktop tool).
3. **Write a short skill.** `SKILL.md` stays under 60 lines and forces the AI to read `decisions.md` (your tokens,
   type, radii, shadows, grid and bans) before coding and to run `references/review.md` before handing anything back.
   Each rule lives in one file only, around 300–450 lines in total.
4. **Test it blind A/B.** Build three fictional briefs twice (with and without your skill) in fresh, separate chats,
   then run the capture script:
   ```bash
   npm install -D playwright
   node scripts/blind-test.mjs ./tests
   ```
   It shuffles A and B, saves the key in `tests/solution.txt`, checks for broken images and console/HTTP errors, takes
   desktop (1440 px) and mobile (390 px) screenshots, and builds `tests/compare.html`. Pick without knowing which is
   which.
5. **Fix only what failed.** Patch the specific flaws the blind test exposed — or diagnose why it lost or tied — and
   re-test only the brief that failed.

## What's inside

| Where | What |
| --- | --- |
| [`SKILL.md`](SKILL.md) | The five-step guide, boundaries, cold-start and tie/loss rules |
| [`references/interview.md`](references/interview.md) | Forced-choice questions that block vague words like "clean" or "modern" |
| [`references/common-mistakes.md`](references/common-mistakes.md) | Structural mistakes that break personal UI skills |
| [`references/blind-test.md`](references/blind-test.md) | Isolation rules, pre-check gate and what to do with the score |
| [`template/`](template/) | Neutral starter kit: `SKILL.md`, `decisions.md` contract and 6 binary `references/` files |
| [`scripts/blind-test.mjs`](scripts/blind-test.mjs) | Randomizer, error/broken-image check, desktop + mobile screenshots and `compare.html` |
| [`docs/`](docs/) | The three side-by-side comparison plates from the blind test |

## Good to know

- **No style is baked in.** The template holds the structure and leaves every aesthetic call — light or dark, dense or
  airy, flat or shadowed — up to you.
- **No user data is faked.** Usability rules without user testing are marked as design judgment, and patterns you have
  no real case for (long forms, dense tables, login, checkout) stay marked *"No real case yet"*.
- **Everything stays on your computer.** `scripts/blind-test.mjs` uses Node 20+ and Playwright (or `playwright-core`
  with your local Chrome/Edge). No account, no server, nothing uploaded.
- **Works in your language.** The files are in English; your AI follows them and interviews you in whatever language you
  write in.

## License

[MIT](LICENSE). Use it, change it, share it.

Made by [Cuéllar Design](https://cuellardesign.es), with AI.
