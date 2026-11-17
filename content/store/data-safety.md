# Tiny Port: Play data-safety answers (v1)

Marketing, 2026-11-16. These answers are for Play Console → App content → Data safety, for `com.tinyport.app`. They're the same as [Tiny Terminal's](../../idle-airport/store/data-safety.md), because the two games use the same ad and billing code (`tiny-core`) and the same no-analytics rule.

What they're based on:
- The spec: the series ad model (rewarded and interstitial ads, both Google AdMob), local save only, no account, and no analytics (the same rules as Tiny Terminal).
- The only data collected is what AdMob collects for its ads (rewarded and interstitial).

The AdMob lines follow Tiny Terminal's, which were confirmed on 2026-11-16 from kikanshathomas/tinyterminal `docs/admob.md`. **Re-check them in Tiny Port's ads PR** (spec task 21) against the AdMob SDK version that game ships. The remaining lines marked **to confirm** wait for Tiny Port's billing PR (task 22) and Engineering's check of its backup rules (task 20).

## Overview questions

| Question | Answer | Note |
|---|---|---|
| Does your app collect or share any of the required user data types? | **Yes** | Only through the Google Mobile Ads SDK (AdMob), for its rewarded and interstitial ads. |
| Is all user data collected by your app encrypted in transit? | **Yes** | AdMob sends its data over HTTPS. The game itself sends nothing. |
| Which ways can users request that their data is deleted? | **No account, so no in-app request.** | Players can reset their advertising ID in Android settings, and uninstalling deletes the local save. Check whether Play asks for a deletion URL; if it does, point to tinyport.app/privacy. |
| Does your app let users create an account? | **No** | |
| Has the app been independently security-reviewed (MASA)? | **No** | |

## Data types (AdMob only)

These rows follow tinyterminal `docs/admob.md`. The AdMob SDK collects and shares the advertising ID and app set ID, approximate location from IP, app interactions, and diagnostics and other app performance data, for advertising, analytics and fraud prevention, encrypted in transit. **To re-check** in Tiny Port's ads PR.

| Data type | Collected | Shared | Optional? | Purposes |
|---|---|---|---|---|
| **Device or other IDs** (advertising ID, app set ID) | Yes | Yes | Required for ads to work | Advertising or marketing, Analytics, Fraud prevention, security and compliance |
| **Approximate location** (from IP address) | Yes | Yes | Required | Advertising or marketing, Analytics, Fraud prevention, security and compliance |
| **App interactions** (ad views, taps) | Yes | Yes | Required | Advertising or marketing, Analytics, Fraud prevention, security and compliance |
| **Diagnostics** and **Other app performance data** | Yes | Yes | Required | Advertising or marketing, Analytics, Fraud prevention, security and compliance |

**Not collected by the app or by us:**
- Name, email, phone, address or contacts.
- Precise location.
- Photos, videos, audio or files.
- Messages.
- Health or fitness data.
- Financial info, web history or installed apps.

## Notes

- **The game save** stays on the phone. Android's own backup may copy it to the player's Google account, so a save survives a reinstall (spec task 20, Capacitor wrap and backup rules). That backup is handled by Android, not by us, and we can't see it. Google's guidance says Android backup isn't "collection" by the developer; **to confirm** with Engineering.
- **The Remove Ads purchase** is processed by Google Play Billing. We have no server and receive no payment details. Purchase history isn't sent to us; the app only checks the purchase with Google Play on the phone. **To confirm** in the billing PR: if any purchase data reaches an Ubersoft server, add "Purchase history".
- **Consent:** in the EEA, UK and Switzerland, AdMob needs a consent message (Google's User Messaging Platform) before personalized ads. In Tiny Terminal it's shown before ads where consent is required, and players can change their choice under Settings → Privacy options. If they decline, Google shows non-personalized or limited ads. **To confirm** that Tiny Port's ads PR carries the same consent form and Privacy options entry.
- **No analytics:** no Firebase, crash reporter or other tracking SDK. If one is ever added, this form and the privacy policy must change first.
- **No notifications:** the game sends none, the same as Tiny Terminal.
- **Target audience:** 13+ (recommended in [play-listing.md](play-listing.md), section 3). If Thomas adds under-13 groups, these answers change, because Families policy and child-directed ad settings apply.
