# Tiny Port: Google Play listing (v1)

Marketing, 2026-11-16. Spec M6, task 26. Package: `com.tinyport.app`. Language: English (en-US).

The listing is based on the [spec](../docs/game-tiny-port-spec.md) (Pitch, Core loop, Progression, Fleet, Monetization, MVP) and follows the [Tiny Terminal package](../../idle-airport/store/play-listing.md). It describes only what the first release contains: the MVP's two harbors, six stations and three vessels.

Lines marked **to confirm** depend on this game's own ads and billing PRs (spec tasks 21 and 22). Those PRs don't exist yet. They come from `tiny-core`, so they should match Tiny Terminal's confirmed setup, but they must be re-checked when Tiny Port's PRs land.

## 1. Listing text

### App name (21 of 30 characters)

```
Tiny Port: Idle Docks
```

Chosen in the [series name check](../../name-check-tiny-series.md), section 1. "Idle Harbor" would sit next to Tiny Harbor (Steam) and Idle Harbor Tycoon. The name has no "free", "best", "#1", emoji or prices in it. "Harbor", "ships" and "cargo" are in the description for search.

### Short description (77 of 80 characters)

```
Run a tiny harbor: load cargo ships and board ferries at the same busy docks.
```

### Full description (see the count under the box)

```
Build a small quay into a busy harbor, one ship at a time.

Tiny Port is a calm, top-down idle game. Passengers walk from the harbor road through the ticket hall, maybe stop at the pier café, and cross the gangway onto a ferry. At the same time, cargo trucks roll through the gate, containers stack up in the yard, and a crane swings each one onto a cargo ship. When a ship is full, it sails, and the next one ties up. Every full departure earns coins, with a bonus for leaving on time.

RUN THE DOCKS
• Upgrade the ticket hall, the pier café, the gangway, the truck gate, the container yard and the quay crane
• Add lanes, desks, gates and cranes where the queue builds up
• Watch every station get richer as it levels up
• At most three upgrade cards at a time, so the next step is always clear

PEOPLE AND CARGO SHARE THE BERTHS
• Each berth serves one ship at a time, set for ferries or for cargo
• Choose how many berths board passengers and how many load containers
• At the second harbor, swing berths switch between ferry and cargo after a short changeover

FILL YOUR SHIPS
• Watch passengers board and containers stack on deck
• Collect and level up three vessels: the quick Skiff ferry, the Hauler cargo ship and the 90-seat Packet ferry
• Ships are earned with coins, never sold for money

GROW YOUR HARBOR
• Fill departures to open new wings with their own berths
• Open a route to a second harbor, Lantern Bay, with its long stone breakwater and steel cranes
• Your first harbor keeps paying a share of its income through the route

PLAY AT YOUR OWN PACE
• Your harbor keeps earning while you are away, up to a time limit
• Short sessions are fine: check in a few times a day
• No timers to wait on and no energy system

ADS AND PURCHASES
• Free with ads: full-screen ads at natural breaks in play, never in your first minutes
• Watch an optional rewarded video for a short coin boost, up to 12 a day
• One optional purchase, Remove Ads ($2.99 in the US, a one-time payment): turns off the full-screen ads, and gives you the same 12 boosts a day without watching any videos
• No loot boxes, no paid skips and nothing else to buy

ABOUT THIS VERSION
This first release has two harbors, Pebble Cove and Lantern Bay, with three wings each, and three vessels. Other vessels appear in the fleet list, locked. They are not playable in this version.

Your progress is saved on your phone. There are no accounts, no sign-in and no analytics.

Privacy policy: https://tinyport.app/privacy
```

Length: **2,492 of 4,000 characters**, counted by script on the text inside the box.

**Check before submitting:**
- **Boost:** the listing says only "a short coin boost", so Engineering can tune the boost without the listing changing. **To confirm** with this game's ads PR.
- **Price:** Play shows local prices, so "$2.99 in the US" stays true in other countries. **To confirm** that this game's Play Billing product is priced at $2.99 US.
- **Facts from the spec:** two harbors with three wings each (MVP: 6 wings), and one route that pays a share of the first harbor's income (Progression). The Packet's 90 seats come from the Fleet table. The 10-second changeover is described only as "a short changeover", so Engineering can tune it.
- **Offline cap:** Tiny Terminal's spec says the cap can be raised. Tiny Port's spec says only "capped at 2 h", so this listing says "up to a time limit" and makes no promise that it can be raised.
- **"ABOUT THIS VERSION":** the spec says the cruise ship, night ferry, heavy lifter, pilot boat and tug fleet are "held for later, shown locked in the first release". It doesn't say later harbors are shown, so the paragraph names only vessels. If Engineering also shows locked harbors on the route map, add "and harbors … on the map".
- **Names:** Pebble Cove, Lantern Bay, Skiff, Hauler and Packet are the spec's placeholder names, kept "as originals for now" (CEO default 3). If any is renamed before release, update this text.

## 2. Category and tags

- **App or game:** Game.
- **Category:** **Simulation** (recommended), as for Tiny Terminal. Idle harbor and tycoon games such as Idle Harbor Tycoon sit there.
- **Tags** (choose up to 5 in Play Console from Google's list): **Idle**, **Management**, **Tycoon**, **Casual**, **Offline**. Use the closest names Play Console offers.
- **Contact details:** email `support@ubersoft.pro`, website `https://tinyport.app`. A phone number is optional; leave it blank.

## 3. Ads declaration and target audience (Play Console, App content)

- **Contains ads:** Yes (rewarded ads and interstitial ads, AdMob).
- **Advertising ID:** Yes, used for advertising (AdMob). The `AD_ID` permission must be in the manifest. **To confirm** in this game's ads PR.
- **Target age groups:** **13–15, 16–17 and 18+** (recommended, the same as Tiny Terminal). Thomas decides.
  - Picking an under-13 group puts the app under Google's Families policy, which needs Families-certified ad settings and child-directed ad requests.
  - The cartoon look may lead Play to ask whether the app appeals to children. Our answer: it's a harbor-management game aimed at teens and adults, with no child-focused characters or themes.
  - Engineering should set AdMob's requests to match this choice. **To confirm** in this game's ads PR.
- **Government app, news app, financial features, health:** No.

Every Play Console task, with its answer, is in [play-console-checklist.md](play-console-checklist.md). Data safety and content rating are in [data-safety.md](data-safety.md) and [content-rating.md](content-rating.md). The privacy policy is in [privacy-policy.md](privacy-policy.md).

## 4. Screenshot plan (phone, portrait, 1080 × 1920)

There are no store screenshots yet. Design's art set in [`art/`](../art/) has the first harbor (`harbour-1.png`), the vessels, people and cargo, and the stations at Lv 1, 5 and 10. For release, Engineering captures real v1 screens and Design adds the caption band in the brand style (Inter 800 caption, Inter 500 sub-line, cream ground).

**Rules:**
- Show only what v1 can do: Pebble Cove and Lantern Bay, and the Skiff, Hauler and Packet.
- No "CONCEPT" labels.
- No real shipping line, ferry, port or shipbuilder names.
- No prices on screenshots.

Use 6 shots:

| # | Screen to capture | Caption | Sub-line | From the art set |
|---|---|---|---|---|
| 1 | Pebble Cove mid-game: a Skiff boarding at the ferry berth, a Hauler loading at the cargo berth, queues at every station | Run a tiny harbor | People board, cargo loads, ships sail | `harbour-1.png` |
| 2 | A crane swinging a container onto a Hauler, with trucks at the gate and stacks in the yard | Load the cargo ships | Trucks, yard and crane, all in view | `people-cargo.png` |
| 3 | The upgrades sheet with 3 cards, one affordable | Upgrade what slows you down | Instant upgrades, no waiting | — |
| 4 | The same station at Lv 1, Lv 5 and Lv 10 | Watch every station grow | More desks, cranes and finishes | `stations-levels.png` |
| 5 | The fleet screen with the Skiff, Hauler and Packet | Collect and level up ships | Ferries and cargo ships, each with a perk | `vessels.png` |
| 6 | Lantern Bay with a swing berth changing over, or the "While you were away" card over the quay | Open a route to a new harbor | Lantern Bay has its own breakwater and cranes | — |

- **Optional 7th:** the "While you were away" card, captioned "Earns while you're away" with the sub-line "Keep earning between sessions", if shot 6 shows Lantern Bay.
- The art set uses "harbour" in file names. Captions use US English, "harbor".

**Also needed** (in [`brand/`](../brand/)):
- **Icon:** `icon-512.png`.
- **Feature graphic:** `feature.png` (1024 × 500). Check it has no CONCEPT label or claims before upload.

## 5. What needs Thomas or another department

1. **Thomas:** the target age groups (13+ recommended), and OK on the "About this version" paragraph.
2. **Engineering (this game's ads and billing PRs):** the consent message, the `AD_ID` permission, the boost wording, the $2.99 product, and whether locked harbors show on the route map.
3. **The tinyport.app site session:** the privacy page and `app-ads.txt` (see [play-console-checklist.md](play-console-checklist.md)).
4. **QA & Security:** owns the v1 changelog and Play release notes. This listing doesn't include them.
