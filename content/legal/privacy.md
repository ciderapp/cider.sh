---
title: "Privacy Policy"
description: "What Cider stores when you use cider.sh, Taproom, Cider clients, and related services."
date: 2026-12-06
---

# Privacy Policy

**Last updated:** 6 December 2026

This page describes personal data Cider Collective ("Cider", "we", "us") stores when you use our websites, store, apps, and related services. It is based on the code that runs those services, not on a generic template.

Music services you connect in the app (Apple Music and any other provider) have their own policies. This page does not cover what those companies collect.

For Saki and other Cider Discord bots, see the [Discord Bot Privacy Policy](/legal/bot-privacy). That page is the detailed record of support, starboard, sticky roles, and safety tools.

## 1. Who we are and how to reach us

**Controller:** Cider Collective

**Privacy:** [privacy@cider.sh](mailto:privacy@cider.sh)

**Support:** [support@cider.sh](mailto:support@cider.sh)

**Website:** [https://cider.sh](https://cider.sh)

**Store:** [https://taproom.cider.sh](https://taproom.cider.sh)

## 2. Services this policy covers

| Service | What it is |
| --- | --- |
| cider.sh | Public website (this site). Hosted on Cloudflare Pages. |
| Taproom | Account, purchases, downloads, licenses, gifting, device-link, Premier membership. |
| PocketBase | Database Taproom uses in production at `services-connect.cidercollective.dev`. |
| Rise | Update distribution, license checks, lyrics, Cider Remote link, Microsoft Store licensing, in-app bug reports, and the support-session backend Saki talks to. |
| Saki | Discord support bot. Details are on the [bot policy](/legal/bot-privacy). |

Taproom's footer links here (`https://cider.sh/legal/privacy`). Taproom does not have its own privacy page.

## 3. cider.sh (this website)

We did not find analytics, ads, or a first-party account system in this site's code.

**What can be stored in your browser**

* `i18n_redirected`: a cookie set by the language module so the site remembers a locale. Live responses set it with `SameSite=Lax` and a one-year expiry.
* `nuxt-color-mode`: a localStorage key for light or dark theme. The site defaults to dark.

**What we process to serve the site**

* Cloudflare receives the request in order to host and deliver pages. Standard edge request data (including IP address) is visible to Cloudflare as the host. This repo does not set a Cloudflare log retention period.
* Changelog pages fetch public release notes from Rise. That call does not send a Taproom account.

## 4. Taproom accounts, purchases, and licenses

Taproom is the store and account service. Production PocketBase is `https://services-connect.cidercollective.dev`. Field names below come from Taproom types and PocketBase provision scripts. We did not log into the live PocketBase dashboard.

### Email and account

**Stored by us (PocketBase `accounts`, `account_identities`)**

* Email address (lowercased).
* Linked logins: platform (`pl`) and account id (`it`) for email/Stripe, Discord, itch.io, and Patreon.
* Optional supporter flags on the identity row. The PocketBase schema also has JSON `supporter_detail` and `supporter_checked_at`. We did not find a Taproom TypeScript writer for those two fields.
* Merge pointers if staff combine accounts. PocketBase `account_changes` is the change log Rise copies from.

**Why:** so you can sign in, keep purchases across logins, and download or activate Cider.

**Third parties**

* Discord, itch.io, and Patreon, when you use those sign-in buttons (OAuth). Discord JWTs can include the server role IDs that gate supporter access.
* Stripe, when you pay or sign in with the email used at checkout.

OAuth dashboard sessions last 7 days (`CTP-AUTH` httpOnly cookie, plus a non-secret `CTP-SIGNED-IN=1` cookie). Email/Stripe dashboard sessions last 90 days. A Discord OAuth path that mints a client token (not the dashboard session) sets expiry to about 84 days (`60 * 60 * 24 * 7 * 4 * 3` in `oauth/discord/[type].ts`).

The `signin_attempt` cookie lasts 15 minutes (`SIGNIN_ATTEMPT_SECONDS`). The PocketBase `magic_links` row stores hashes of that attempt, not the raw secret, plus a hashed code, try count, expiry, and whether it was used. Purchase and gift magic-link emails say the link expires in 24 hours. A cleanup job deletes expired magic-link rows after a further 48 hours.

### Purchases and payment

**Held by Stripe, not stored as card numbers in Taproom**

* Card numbers, bank details, and the Stripe customer vault. Checkout uses Stripe Checkout / PaymentIntents.
* Billing address (`billing_address_collection: 'required'`) and Stripe Tax (`automatic_tax.enabled`). Adaptive pricing is on.

**Stored by us (PocketBase `purchases` and `purchases_unconfirmed`)**

* Email, product key, amount in cents, currency, status (`pending`, `processing`, `completed`, `cancelled`, `failed`, `refunded`).
* Stripe payment intent id and optional Stripe customer id.
* Magic-link token fields used to finish first login, and the JWT id after you sign in.
* JSON `metadata` from checkout: pricing region, IP-derived country, retry/card-country fields, promo and discount ids, gift recipient email and note (up to 280 characters), and timestamps if the buyer confirmed email or beta terms.

**Why:** to take payment, issue a license, send the download email, and show order history.

**Regional pricing.** Taproom reads country from Cloudflare's `CF-IPCountry` header (and similar edge headers) to pick a price tier. Stripe also sees the card country. A mismatch can be stored on the purchase for a retry. Waitlist signups store that country code too.

**Unconfirmed rows.** A cleanup job can delete `purchases_unconfirmed` rows with no successful Stripe payment: pending after 4 hours, processing after 8 hours, failed or cancelled after 24 hours. It does not delete confirmed `purchases`. It skips a row that still has a payment intent until Stripe is checked.

**Premier membership** (`premier_subscriptions`, `premier_payments`)

* Identity key (email or `discord:` / `itch:` / `patreon:` plus id), billing email, Stripe customer/subscription/price ids, status as Stripe sends it, period dates, cancel-at-period-end, and paid invoice rows (amount, currency, period, whether reversed).

Staff can cancel Premier in Taproom. Refunds are made in Stripe, not in Taproom's cancel route.

### Gifting

PocketBase `gifts`: buyer email, optional signed-in identity, recipient email, optional note, gift code, product, status, Stripe payment intent id, and redemption email/purchase id. Gift claim and checkout use Cloudflare Turnstile.

### Magic-link login and mail

Taproom sends mail with nodemailer. The code defaults `SMTP_HOST` to `smtp.office365.com` (port 587). Production may override `SMTP_HOST` / `SMTP_USER`. Confirm the live SMTP host before treating Microsoft 365 as certain.

Emails we found in code: magic-link / sign-in codes, purchase confirmation, gift delivery and receipts, waitlist launch mail.

### Downloads, client activation, and device-link

* Download and OTA routes write to PocketBase `license_user_id_access` (username, global name, event type, license platform, supporter flag, token id, and `accessed_from` IP when the request context has one). Event types include token renewal, dashboard token creation, client heartbeat, OTA check/download, client download, and hardware-id move.
* Client JWTs can carry a machine id (`HWID`, `cider-hwid-v1`) the app sends, plus username, platform, scopes, product entitlements, and account id. Dashboard mint sets expiry to 6 months. The JSON body also returns `user_ip` (the request IP) next to the token. That IP is not a named JWT claim in `UserJWT`.
* Some installer URLs are signed Google Cloud CDN/GCS links. Some OTA paths sign CloudFront URLs (`CLOUDFRONT_KEY_PAIR_ID`).
* Client activation stores `license:hwid`, `license:iz-url`, `license:product`, and related keys in the browser for the login handoff.
* PocketBase `revoked_tokens`: token id, user identifier, bound HWID, presented HWID, reason (for example `hwid-move` or `email-move`).
* If `MOVE_ALERT_DISCORD_WEBHOOK` is set, a hardware-id move can POST username, token id, truncated HWIDs, and source IP to a Discord webhook. Empty disables it. A failed webhook does not block the request.
* PocketBase `device_links`: hashed device secret, 8-character user code, product, status, optional grant JSON. Rows are meant to live 10 minutes (`LINK_TTL_MS`). Used so a TV or similar client can be approved from a signed-in browser. Cider for Android device-link does not send an HWID.

### Cloudflare Turnstile

Checkout, gift purchase, and gift email-claim send a Turnstile token. Taproom verifies it with Cloudflare (`challenges.cloudflare.com/turnstile/v0/siteverify`) and may pass the visitor IP as `remoteip`. Turnstile is not used on Stripe webhooks.

### Waitlist

PocketBase `product_waitlist`: email, product, country (from the edge header), optional source/UTM string, notified flag. Rate-limited by IP in process memory (5 per 10 minutes). The IP itself is not a waitlist field.

### Staff tools

PocketBase `staff` (cider.sh emails only) and `staff_audit` (actor, action, target, JSON details) record customer email changes, grants, Premier moves/cancels, and promo codes.

### Lyrics apps (Taproom OAuth for third-party lyrics tools)

PocketBase `app_clients`, `app_auth_requests`, `app_codes`, `app_grants`, `app_refresh_tokens`: app name, owner, redirect URIs, hashed codes/tokens, and the Taproom user ids (`it`, `pl`) that granted access. Refresh tokens expire after 90 days (`REFRESH_TTL_MS`). A staff sweep deletes expired auth rows.

**Browser storage on Taproom (not PocketBase)**

* `sessionStorage.state:user`: a snapshot of the signed-in JWT claims for the tab.
* `taproom:overlay`: overlay style plus a token used to talk to Cider on your machine. We did not find code that uploads that token to PocketBase.
* Overlay and license handoff keys stay in the browser unless you copy a link that includes them.

## 5. Rise (updates, license checks, Remote, lyrics, Microsoft Store)

Rise runs on Google Cloud (this audit used the `gcp` branch of `ciderapp/rise`). It talks to Postgres, Google Cloud Storage / Cloud CDN for installers, and Taproom for "is this license still valid?"

**License token checks**

* Rise verifies Taproom-signed client tokens. Flagged or rejected builds can be logged with license id, platform, build hash/signer, and IP (`token_v2_routes.go`).
* Rate limits for those routes key on license id, or on IP if there is no token.
* Rise copies Taproom account email and login identities into its own account-sync tables so clients keep working if Taproom is briefly down.

**Updates**

* Version metadata and installer blobs. Google Cloud Storage and Cloud CDN serve files. Taproom also signs some OTA URLs with CloudFront. A valid license is required for some channels (including supporter-only and Premier). We did not find a per-user download history table in Rise for those blobs. Taproom's access log still records OTA and client downloads.

**Cider Remote / link**

* Postgres stores device id, device name, platform, app version, last seen times, playback session JSON, and an Apple ID fingerprint (bytes). Device rows and forget markers last 24 hours. Session rows last 7 days (`link_repository.go`).

**Listening parties**

* Postgres `listening_parties` and `listening_party_members` store the Taproom account id of the host and members, a party name, invite code, roles, join and leave times, and kick or ban flags.
* Live queue and playback sit in Rise process memory. A queue snapshot can be written for crash forensics and is not used to restore a party.
* Ended party rows (and their members) are deleted after 7 days (`main.go`).

**Microsoft Store**

* Postgres `MsftLicense` (store user id, product, trial flag, dates), `MsftDeviceActivation` (hardware id, first/last active), blacklisted hardware ids, and revoked store tokens.

**Lyrics**

* Cached lyrics and translations, plus user-submitted lyrics (`submitterId`, optional platform, track metadata, TTML). Some translations are produced on Cider-controlled systems. This policy does not name internal model software.
* Contributor profiles (including avatars). Hidden avatars are purged after 30 days.

**In-app bug reports**

* Title, body, category, client info, optional Taproom id, optional HWID, screenshots (Google Cloud Storage), and a GitHub issue if staff file it. No email field on that row. Screenshot and log size limits are in Rise. Duplicate reports are grouped for 14 days.

**Support sessions (Saki's backend)**

* Rise exposes `/api/v1/support/sessions`. Rows live in `rag_sessions` / `rag_messages` (title, metadata, message role and content). Rise counts those rows as support cases. The [bot policy](/legal/bot-privacy) describes how Saki uses a language model on computers Cider controls, that the model is used only to answer the question, and that messages are not used to train models.
* This Rise branch has no `DELETE` job for `rag_sessions`. The bot policy's 30-day support-session deletion is documented for the owner to confirm against production jobs that may live outside this repo.

**Metrics**

* Prometheus request metrics (path, status, duration). Link metrics are gauges and counters, not a user profile store.

## 6. What we do not store (from the code we read)

* We do not store card PAN or CVC. Stripe does.
* cider.sh source has no Google Analytics, Plausible, or similar tag.
* Saki does not keep a general archive of Discord chat. Starboard copies live in Discord. See the bot policy.
* This audit did not include the Cider desktop/Android client source (`ciderapp/Cider-2`). We cannot say from this run whether the music client stores playback or library data on Cider servers beyond the license, update, Remote, lyrics, parties, and bug-report paths above.
* Taproom has no self-serve export or delete API. Requests go to the emails in section 10.

## 7. Cookies and local storage (summary)

| Name | Where | What |
| --- | --- | --- |
| `i18n_redirected` | cider.sh | Locale hint. |
| `nuxt-color-mode` | cider.sh localStorage | Theme. |
| `CTP-AUTH` | taproom.cider.sh | httpOnly session JWT. |
| `CTP-SIGNED-IN` | taproom.cider.sh | `1` if a session exists. Not the token. |
| `signin_attempt` | taproom.cider.sh | Email-code attempt. 15 minutes. |
| OAuth state cookie | taproom.cider.sh | Random state for Discord / itch / Patreon redirects. |
| Cloudflare / Turnstile | taproom.cider.sh checkout and gift flows | Bot check. See Cloudflare's policy. |
| `sessionStorage.state:user` | taproom.cider.sh | Signed-in JWT snapshot for the tab. |
| `license:hwid` and related `license:*` keys | taproom.cider.sh localStorage | Client activation handoff. |
| `taproom:overlay` | taproom.cider.sh localStorage | Overlay style and local Cider API token. |

## 8. Retention (only where the code says)

| Data | Retention in code |
| --- | --- |
| Device-link rows | 10 minutes. |
| Email/Stripe session cookie | 90 days. |
| OAuth dashboard session cookie | 7 days. |
| Discord client-token OAuth path | About 84 days. |
| Client license JWT | 6 months. |
| Sign-in attempt cookie | 15 minutes. |
| Purchase/gift magic-link | 24 hours (email copy and `magic_link_expires`). Expired rows cleaned after a further 48 hours. |
| Unconfirmed purchases without a successful payment | Pending 4 hours, processing 8 hours, failed/cancelled 24 hours. |
| Lyrics-app refresh tokens | 90 days. |
| Cider Remote devices / forget markers | 24 hours. |
| Cider Remote sessions | 7 days. |
| Ended listening parties | 7 days. |
| Hidden lyrics avatars | 30 days. |
| Sticky-role copies (Saki) | 30 days after leave. See bot policy. |
| Saki support sessions | Bot policy says 30 days after last activity. Not implemented as a delete in Rise `gcp` as of this audit. |
| Purchases, gifts, Premier, accounts, access logs, revoked tokens | No expiry job found. Kept while the account/order exists, unless staff or a deletion request changes them. |
| Stripe records | Stripe's retention. |

## 9. Third parties

| Party | Role |
| --- | --- |
| Stripe | Payments, customers, subscriptions, invoices, billing address, Stripe Tax, customer portal. |
| Cloudflare | cider.sh hosting, Taproom edge IP/country headers, Turnstile. |
| SMTP provider | Outbound mail. Code default is `smtp.office365.com`. Confirm production. |
| Discord | OAuth login, community, Saki. Optional HWID-move webhook if that env var is set. |
| itch.io | OAuth login and some purchases. |
| Patreon | OAuth login and supporter checks. |
| Google Cloud | Rise compute, Postgres, Cloud Storage, Cloud CDN. Taproom signed download URLs. |
| CloudFront | Some Taproom OTA signed URLs. |
| GitHub | Staff bug reports and in-app reporter issues. |
| Microsoft | Microsoft Store licenses (Rise `msft_*` tables). |
| Apple | MusicKit developer tokens Rise fetches for the app. Apple's own Music privacy policy still applies to playback. |

We did not find code that sells your data or that sends support questions to an outside AI company. The bot policy states those points for Saki.

## 10. Your rights

You can ask to see, correct, or delete personal data we hold, subject to law (including GDPR, CCPA for California residents, and LGPD for residents of Brazil).

Email [privacy@cider.sh](mailto:privacy@cider.sh) or [support@cider.sh](mailto:support@cider.sh). For Discord bot data, include your Discord user ID (see the [bot policy](/legal/bot-privacy)). For Taproom, include the account email.

We will need enough information to match the request to an account. We may refuse a request that the law allows us to refuse (for example records we must keep for a paid license, fraud, or a legal duty). We do not charge a fee unless a request is excessive.

California residents can ask what we collected in the last 12 months and ask for deletion, with the same contact path. We did not find an advertising pixel or a "sale of data" integration in these repos. If that is wrong in production config we cannot see, tell us and we will correct this page.

## 11. Changes

We will change the "Last updated" date when this page changes. Check this page for the current text. Where the law requires a new consent, we will ask for it.

## 12. Related documents

* [Discord Bot Privacy Policy](/legal/bot-privacy)
* [Code of Conduct](/legal/conduct)
