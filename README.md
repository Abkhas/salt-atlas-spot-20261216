# The Salt Atlas — spot the difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/salt-atlas-spot-20261216/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/salt-atlas-spot-20261216/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

The harbour atlas holds **864 harbour charts** in **36 folios**, each re-inked
in **13 places** — **11,232 differences** across **36 kinds** of re-inking,
catalogued in the Tide Clerk's Codex. Catch every slip before the atlas
seals, while **the Tide Clerk** re-inks the copy: every twenty seconds his
pen passes and one unfound slip is lost for good. Found slips are named in
the Keeper's Log ("lighthouse stripes: 3 -> 2", "gulls over the mast: 5 -> 3");
lost ones are struck through in red.

Tools are priced in time: the **UV lamp** (H) narrows the hunt to one dashed
lavender circle for -10s, the **loupe** (Z) magnifies 2.2x, a wrong click
costs -5s and breaks your streak. All 864 charts stand proven.

Every count is derived and audited in code — `node tools/validate.mjs`
regenerates all 864 charts and proves 11,232 named, spaced differences,
no two charts alike.

Play: open `game/index.html` in desktop Chrome. Click either chart to mark
a slip · H UV lamp · Z loupe · C codex · G atlas wall · N next chart · P pause.
A found slip scores by how fast the chart was read, and the streak multiplier
rewards consecutive finds without a wrong click.

MIT licensed. Original art, names and code; no assets, no network.
The atlas wall (G) lists all 864 charts by folio, so any chart can be
replayed directly from its folio and number.
