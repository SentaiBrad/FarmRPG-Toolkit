# FarmRPG Toolkit: an overhaul for Farm RPG (farmrpg.com)

**A userscript that improves [Farm RPG](https://farmrpg.com/)'s own pages: more of what you need to know on
each one, handier buttons, and less going back and forth.** For Tampermonkey and Violentmonkey, on desktop and on
phones.

[![Install FarmRPG Toolkit](https://img.shields.io/badge/Install-FarmRPG%20Toolkit-2ea44f?style=for-the-badge)](https://raw.githubusercontent.com/SentaiBrad/FarmRPG-Toolkit/main/farmrpg-toolkit.user.js)

Farm RPG leaves a lot for you to work out, look up on buddy.farm or find in the Library. The Toolkit builds it into
the game. Pages show what you'd otherwise look up, next to your own inventory. Shops and lists are sorted so the
useful things come first. Reminders tell you when My Kitchen needs you, and shortcuts cut down the tapping.

Every part can be switched off, and it never plays the game for you: nothing happens unless you tap it.

<p align="center">
  <img src="images/my-kitchen.png" width="800"
       alt="My Kitchen in Farm RPG with FarmRPG Toolkit: the meal list shows how many of each meal you have"><br>
  <em>My Kitchen: how many of each meal you have, in the meal list.</em>
</p>
<p align="center">
  <img src="images/workshop-mastery.png" width="800"
       alt="My Workshop in Farm RPG with FarmRPG Toolkit: Mastery progress next to each craft"><br>
  <em>My Workshop: your Mastery progress next to each craft.</em>
</p>
<p align="center">
  <img src="images/locksmith.png" width="520" align="top"
       alt="The Locksmith in Farm RPG with FarmRPG Toolkit: every item a Picnic Basket gives">
  <img src="images/toolkit-menu.png" width="235" align="top"
       alt="The FarmRPG Toolkit menu: Data check and shortcuts at the bottom of the game's left menu"><br>
  <em>The Locksmith: what a container gives before you open it. The Toolkit menu: the Data check and your shortcuts.</em>
</p>

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/) in your
   browser. On a phone, use a browser that runs them, such as Firefox for Android.
2. Tap or click **[Install FarmRPG Toolkit](https://raw.githubusercontent.com/SentaiBrad/FarmRPG-Toolkit/main/farmrpg-toolkit.user.js)**.
   Your script manager opens the script and offers to install it.
3. Reload Farm RPG.

**On a phone, add Farm RPG to your home screen.** In Firefox for Android, open the game, tap the menu (⋮) and
choose **Add to Home screen**. Opened from that icon, the game runs like an app: Firefox's address bar and toolbar
are gone, so you get more of the screen, and the Toolkit works the same.

Updates arrive on their own through your script manager. Every feature, and each part of it, can be switched on or
off: **My Settings > FarmRPG Toolkit**, or the **Toolkit** bar (the compass) at the bottom of the left menu.

## Features

- **Farm and kitchen:** [crop harvest amounts and grow times](FEATURES.md#crop-amounts),
  [stir, taste and season timers for My Kitchen](FEATURES.md#cooking-help),
  [what each meal does and how long it lasts](FEATURES.md#food-enhancement),
  [which meals you have active](FEATURES.md#meal-reminders), [mastery progress](FEATURES.md#mastery).
- **Exploring, fishing and mining:** [your inventory of everything that drops in a place](FEATURES.md#place-counts),
  [the next reward floor in each mine](FEATURES.md#mining),
  [smaller buttons on a wide screen](FEATURES.md#compact-buttons),
  [which choice to press for a Redbrook Adventure's ending](FEATURES.md#adventure-guide).
- **Items and shops:** [what an item is used for and where to get it](FEATURES.md#item-uses),
  [what's inside your Locksmith containers](FEATURES.md#locksmith-rewards),
  [other ways to get Flea Market and Event Shop items](FEATURES.md#flea-market),
  [sorting the Workshop, and hiding what you can't craft](FEATURES.md#workshop-sort),
  [what the Wishing Well can give for an item](FEATURES.md#wishing-well),
  [pet items over max inventory](FEATURES.md#pet-items).
- **Townsfolk and progress:** [townsfolk loves, likes and hates, and Friendship XP per gift](FEATURES.md#friendship-gifts),
  [how to unlock Sinking Swamp, Gary's Crushroom and House of Cards](FEATURES.md#unlock-goals),
  [what each Help Request still needs](FEATURES.md#help-requests),
  [Temple of Reward chain progress](FEATURES.md#temple-helper),
  [what the game's secret hints mean](FEATURES.md#library-hints),
  [Schoolhouse quiz answers](FEATURES.md#quiz-answers).
- **Everywhere:** [what's only here for an event, and when it goes](FEATURES.md#event-marks),
  [buddy.farm links](FEATURES.md#buddyfarm-links),
  [Enter to press Yes in popups](FEATURES.md#enter-for-yes),
  [holding + or − to keep counting](FEATURES.md#hold-to-count),
  [a Toolkit menu with your shortcuts](FEATURES.md#toolkit-menu).

Each one links to its full description in **[FEATURES.md](FEATURES.md)**. What changed in each version:
**[CHANGELOG.md](CHANGELOG.md)**.

## Respectful of the game and its server

- **It never plays for you.** Nothing runs on its own. A few buttons do a small job for one tap of yours, always with
  the game's own actions: selling a fishing spot's unlocked fish (it asks first), collecting one item from your mailbox,
  crafting what Quick Craft is out of and, only if you switch it on, Plant All after your own Harvest All.
- **Light on the server.** Nothing runs on a timer, and most features fetch nothing: they use the pages you open and
  the game's own replies as you play.
- **Gold perks stay worth buying.** Features help players without a perk but never replace it.

## FAQ

**Will it spoil things?**
Not unless you ask. Quiz answers and How to unlock steps start folded, and nothing shows until you tap it.

**Does it work on my phone?**
Yes, in a mobile browser that runs Tampermonkey or Violentmonkey, such as Firefox for Android. Tap the Toolkit's
dotted text (or hold a link) to see its tooltip.

**Does it need FRPG HUD or another script?**
No. It works on its own, and alongside other Farm RPG scripts.

**Something looks wrong. What do I do?**
Open the Toolkit menu, tap **Debug**, copy the report and
[open an issue](https://github.com/SentaiBrad/FarmRPG-Toolkit/issues) with it.

## Credits

- Game data: [Buddy's Almanac (buddy.farm)](https://buddy.farm/) by coderanger, and the Farm RPG Library (in-game wiki).
- Ideas from other Farm RPG userscripts, including "FarmRPG - Show Friendship XP" (Greasy Fork 521864) and
  "Locksmith Gold Indicator".
- Farm RPG is owned and operated by Magic & Wires LLC. This is a fan-made script, not affiliated with or endorsed by
  Magic & Wires.

## License

[MIT](LICENSE)
