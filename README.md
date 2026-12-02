# FarmRPG Toolkit: an overhaul for Farm RPG (farmrpg.com)

[![Install](https://img.shields.io/badge/Install-FarmRPG%20Toolkit-2ea44f?style=for-the-badge)](https://raw.githubusercontent.com/SentaiBrad/FarmRPG-Toolkit/main/farmrpg-toolkit.user.js)
[![Tampermonkey](https://img.shields.io/badge/Tampermonkey-supported-00485b)](https://www.tampermonkey.net/)
[![Violentmonkey](https://img.shields.io/badge/Violentmonkey-supported-1e1e1e)](https://violentmonkey.github.io/)
[![Mobile](https://img.shields.io/badge/Firefox%20for%20Android-works-ff7139)](#install)
[![Last commit](https://img.shields.io/github/last-commit/SentaiBrad/FarmRPG-Toolkit)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

**FarmRPG Toolkit** is a free, open-source userscript for [Farm RPG](https://farmrpg.com/) (farmrpg.com), the
text-based farming MMO set in Redbrook. It adds helpful information and shortcuts to the game's own pages: friendship
gifts and XP, meal effects, item uses, crop amounts, the Flea Market, the Temple, mastery, mining, quiz answers and more.
It never plays the game for you: every button is at most one game action, done through the game's own controls.

Works in **Tampermonkey** and **Violentmonkey**, on desktop and on mobile browsers that support them (for example
Firefox for Android).

## Install

**[➜ Install FarmRPG Toolkit](https://raw.githubusercontent.com/SentaiBrad/FarmRPG-Toolkit/main/farmrpg-toolkit.user.js)**

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/) in your
   browser.
2. Tap or click **Install FarmRPG Toolkit** above. Your script manager opens the script and offers to install it.
   (This link works on phones too, where GitHub hides its "Raw" button.)
3. Reload Farm RPG.

Updates arrive on their own through your script manager. Settings: **My Settings > FarmRPG Toolkit**, or the
**Toolkit** bar (the compass) at the bottom of the left menu. Every feature, and each part of it, can be switched on
or off there.

## Features

Every feature in detail (where it shows, what you see, its settings, where its data comes from):
**[FEATURES.md](FEATURES.md)**. What changed in each version: **[CHANGELOG.md](CHANGELOG.md)**.

- **Friendship Gifts**: loves, likes and hates on Friendship Levels; the XP each gift gives in mailboxes.
- **Item Uses**: what an item is for and where to get it, on its page.
- **Food Enhancement**: what each meal really does and how long it lasts.
- **Cooking Help**: when to stir, taste and season in My Kitchen, and reminders that open it.
- **Meal Reminders**: a "Food" button on pages where a meal helps, with what's running.
- **Locksmith Rewards**: what your containers give, and what containers in shops hold.
- **Flea Market**: bundles first, where else the hourly items come from, and your counts.
- **Pet Items**: the items that would go over your cap first.
- **Temple Helper**: each chain's progress, and buttons that fill in the amount.
- **Mastery**: your mastery against the next target, where you craft, grow and explore.
- **Crop Amounts**: what a planting gives, grow times and your counts, on the farm.
- **Mining**: each mine's next reward floor and its charms.
- **Unlock Goals**: where each part of an account unlock comes from, and your next step.
- **Library Hints**: what a hinted secret is, and how far along you are.
- **Quiz Answers**: the right answer under each Schoolhouse quiz question, folded until you open it.
- **Wishing Well**: what a toss of the item you picked can give, and the chance of each.
- **Place Counts**: your counts of what a place gives, under its explore buttons and at fishing spots.
- **Compact Buttons**: shorter game buttons on a wide screen, so more of the page fits (fishing so far).
- **buddy.farm Links**: a small buddy.farm button after every place, quest, pet and townsfolk, and on their pages.
- **Enter for Yes**: with a keyboard, Enter presses Yes in the game's Yes / Cancel popups.
- **Toolkit Menu**: the Data check, shortcuts, Settings and Debug, at the bottom of the left menu.

On phones, tap the Toolkit's dotted text (or hold a link) to see its tooltip.

## How it treats the game

- **No automation.** Nothing runs on its own. The one button that acts for you, "Sell Unlocked Fish from (a place)",
  asks first, then sends the game's own sale for each unlocked fish from that place.
- **Gold perks stay worth buying.** Features help players without a perk but never replace it, and add to it for
  players who own it.
- **Gentle on the server.** Nothing is read on a timer. The Toolkit reads what's on pages you open yourself, and the
  Data check tells you which page to open when something hasn't been seen. Your counts follow the game's own replies
  as you play, which costs nothing. A background read happens only right after an action that changed something the
  reply doesn't say (one inventory read after Harvest All, an item's page after you craft it, once 10 seconds after
  you stop exploring or fishing), when a page that shows your counts opens, or the first time something is needed
  (your Museum, once; a new poll's title, once; a place's info page the first time you explore there, then once a
  month or when you find something new there), one request at a time. Item pages read buddy.farm,
  not the game's server.
- **Plays well with others.** Needs no other script (FRPG HUD and the like). No page globals, no wrapping of the
  game's network calls; every id, class and saved setting starts with `frx`. Follows the game's dark and light mode.

## FAQ

**Is this a Farm RPG bot?**
No. Farm RPG's rules ban bots and scripts that play the game for you, and the Toolkit doesn't: it only shows
information and shortcuts on the pages you open. See [How it treats the game](#how-it-treats-the-game).

**Does it work on my phone?**
Yes, in a mobile browser that runs Tampermonkey or Violentmonkey, such as Firefox for Android.

**Does it need FRPG HUD or another script?**
No. It works on its own, and alongside other Farm RPG scripts.

**How do I update it?**
Your script manager checks for updates on its own. To check now, use its own update check.

## Credits

- Game data: [Buddy's Almanac (buddy.farm)](https://buddy.farm/) by coderanger, and the Farm RPG Library (in-game wiki).
- Ideas from other Farm RPG userscripts, including "FarmRPG - Show Friendship XP" (Greasy Fork 521864) and
  "Locksmith Gold Indicator".
- Farm RPG is owned and operated by Magic & Wires LLC. This is a fan-made script, not affiliated with or endorsed by
  Magic & Wires.

## License

[MIT](LICENSE)
