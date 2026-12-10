# SPEC: Pink Rodeo Tattoo Club one-page website

Project folder: `~/Desktop/pink-rodeo-tattoo-club`. Live at https://pinkrodeotattooclub.co.uk (GitHub Pages, public repository). This document records what the site is and why; the README explains how to run and update it.

## 1. Context

Federica Aiello is a fine line tattoo artist in North London. The page exists to get visitors to DM her on Instagram and follow her. It also has to rank for local searches and be measurable in GA4 and Search Console, as part of a marketing portfolio. Plain HTML, CSS and JavaScript. No build step, no framework.

## 2. Status of the material

| Item | Status |
|---|---|
| Logo | Done, in the hero |
| Photos of her work | Done, 17 in the gallery (butterflies and pumpkin with bow added 11 October; floral scissors, KB initials, swallows, shadow script and tiny heart added 10 December) |
| About text and portrait | Done |
| GA4 ID `G-WEJ9S352CD` | Done, in `script.js` |
| Link-preview image | Done, `assets/social-preview.jpg` |
| FAQ | Done (24 October 2026): its own page, `/faq/`, 19 questions chosen from Google "People also ask" and answered by Federica |

Decisions made with the user, overriding the original brief: the palette follows Federica's Instagram (pearl grey and rose); the copy is in first person and may say "female tattoo artist"; the butterflies photo is used; "since 2019" is included; the repository is public. Full-size originals live in `originals/`, which git ignores and the site never publishes (five originals contained GPS coordinates, so they must never be uploaded).

## 3. Page structure (home page `index.html`; redesigned 14 November 2026)

The redesign takes its layout ideas from primitivearttattoo.it and geniusathleticenter.it while keeping the palette, tone and SEO text. Sections alternate grey and white bands, each title has a small pink label above it (aria-hidden, decorative) with a fine pink "thread" line running down into it, and the sections below the About box fade in gently as they scroll into view (`data-reveal`, skipped for reduced motion and without JavaScript).

1. **Skip link** (visible on focus): "Skip to content".
2. **Consent banner**: right after the skip link in the page order, fixed to the bottom of the screen, Accept and Decline with equal prominence.
3. **Top bar** (sticky): small round logo and "Pink Rodeo Tattoo Club" on the left; Home, Gallery, FAQ and a pink Book button on the right. Below 900px the links fold into a button of three lines. The same bar is on `/gallery/` and `/faq/`. Book goes to `/#book` (on the gallery page it jumps to that page's own booking band). Add new pages to every menu and to `sitemap.xml`.
4. **Hero** `<header>`: pink kicker "Pink Rodeo Tattoo Club · North London", the `<h1>`, one lead line, and the cowboy-boot photo in the star frame on the right (stacked on phones). No buttons here.
5. **Fact strip**: white band with Tattooing since 2019, North London, Tuesday to Saturday, By appointment (pink stars between them; two pairs on phones).
6. **About** `<section>`: light pink box with Federica's photo as a small oval in a pink ring with two little pink stars (chosen by Federica, 15 November 2026), and the label "About me"; side by side from 900px (photo left, text left-aligned), photo above the text on phones and kept small there (7.5rem wide; 9rem on tablets; 13rem beside the words). Under the box: Message me on Instagram and Follow me on Instagram buttons (`data-location="about"`).
7. **My recent work** on a white band (label "Portfolio"): one row of the 8 newest photos that scrolls sideways (1.2 visible on phones, 2 from 600px, 3 from 900px, 4 from 1400px), arrow buttons, a "See the full gallery" end card and button. Photos open in the viewer.
8. **Your questions** (label "Good to know"): 4 questions copied word for word from the FAQ page, as tap-to-open panels, then "See all questions" to `/faq/`.
9. **Ready for your tattoo?** on a white band (label "Booking", `id="book"`): what to send, then the standard call to action.
10. **Footer**: copyright line with "Cookie choices", then the Copyright and Privacy notes. No columns.

**Phone DM button** (added 17 November 2026, below 900px only, on all three pages): the pink "Message me on Instagram" button floating on its own near the bottom of the screen (no bar behind it since 17 November; taps beside it reach the page) (`data-location="sticky"`). It slides up once the hero has scrolled away and hides while any other DM button, the footer or the cookie banner is on screen. Without JavaScript it never shows.

**Standard call to action** (end of home, gallery and FAQ pages): the pink "Message me on Instagram" button, then round Instagram, TikTok and email icons. The round icons appear only at the end of a page.

Heading order: h1, then h2 "Hi, I'm Federica Aiello", "My recent work", "Your questions", "Ready for your tattoo?", "Copyright" and "Privacy".

### Gallery page (`/gallery/`, added 14 November 2026)

Title `Fine Line Tattoo Gallery | Pink Rodeo Tattoo Club`; h1 "Fine Line Tattoo Gallery" (title case so Google shows both subpages the same way); all 17 photos in the framed grid, newest first, opening in the viewer; then the "Ready for your tattoo?" band with the standard call to action (`data-location="gallery"`). Head holds ImageGallery (17 ImageObjects, creator Federica) and BreadcrumbList data.

### FAQ page (`/faq/`, added 24 October 2026)

Title `Fine Line Tattoo FAQ, Cost and Aftercare | Pink Rodeo Tattoo Club`; h1 "Fine Line Tattoo FAQ" (no intro text under it; keywords live in the answers); four h2 topic groups (About fine line tattoos, Booking and cost, Your appointment, Healing and aftercare) with the 19 questions as h3 in light panels, then "Still have a question?" (label "Get in touch") with the standard call to action. The answer "Where can I see your work?" links to `/gallery/`. Same consent banner, tracking and footer as the home page. Its head holds FAQPage and BreadcrumbList data that repeats the visible answers exactly. Google shows FAQ rich results only for government and health sites, so the data is there for clarity, not for a special result. Rules agreed with Federica: she supplies every answer; prices appear only as "from £60 for 0.5 to 2 cm"; "North London" only; working days "from Tuesday to Saturday" (matches her Google Business Profile; she can book a room on other days but that is not mentioned); touch-up free within 30 days if both agree it is needed, and it does not make the tattoo darker or longer lasting; aftercare is panthenol cream or Vaseline, cling film for the first 24 hours only, washed and re-wrapped in fresh cling film each time the tattoo is washed, second skin 24 hours then 48 hours.

## 4. Copy (British English, first person as Federica; last revised 12 October 2026)

**Title tag** (61 characters, 545 px wide in Google's title font, so it is not cut off): `Fine Line Tattoo Artist North London | Pink Rodeo Tattoo Club`

**Meta description** (150 characters): `I'm Federica Aiello, a fine line tattoo artist in North London. Pink Rodeo Tattoo Club is my little community for small tattoos with personal stories.`

**Positioning (10 Dec 2026):** Pink Rodeo Tattoo Club is presented as Federica’s tattoo community, not a studio. It appears woven into the home About text (with @federicaiellotattoo), in a first FAQ question "What is Pink Rodeo Tattoo Club?" that must not repeat the About text, in the meta description and in the Organization JSON-LD with `founder`. No event wording.

**Hero**
- Logo: Federica's logo image
- h1: Fine line tattoo artist in North London

**About** (h2: Hi, I'm Federica Aiello), in a light pink box with her tall oval portrait on its top edge
> I'm a female tattoo artist, and I've been tattooing since 2019. I specialise in delicate fine line tattoos that look as if they’ve always been there.
>
> From a tiny tattoo that holds a memory to a design we create from scratch, every one is made with patience and a light touch.
>
> *Small tattoos with personal stories, made to be yours.* (closing line, in the heading font)

"Since 2019" was added at the user's request, overriding the original no-years rule.

**My recent work** (h2): 17 photos in frames, newest first. New photos always go on top of the gallery and at the start of the home page row, so returning clients see them straight away. Current order (floral scissors, swallows, shadow script, tiny heart, KB initials, cowboy boot, stars, pumpkin with bow, Luna, boots stamp, butterflies, clock tower, lemon stamp, two stars, four, numbers, forearm script). Clicking a photo opens a larger copy in a viewer (previous and next buttons, arrow keys, Escape or the close button to leave).

**Ready for your tattoo?** (h2, the closing section)
> I work by appointment in North London, from Tuesday to Saturday. To enquire, send me a DM on Instagram with:

Four bullet points on one line (they wrap on narrow phones): Your idea, The placement, The approximate size, A reference picture, if you have one. No box.

> I'll get back to you with availability and a quote.

> You need to be 18 or over and bring photo ID to your appointment.

Buttons: **Message me on Instagram** and **Follow me on Instagram**. Under them, three round icon buttons: Instagram (Instagram gradient), TikTok (black with its red and cyan edges) and email (rose).

**Footer**
- One row: © 2026 Pink Rodeo Tattoo Club. All rights reserved. and the "Cookie choices" button.
- **Copyright** (h2, small, runs in with the text; added 24 October 2026): "The photos, designs, words and logo on this site belong to Pink Rodeo Tattoo Club and Federica Aiello. Please do not copy, reuse or repost them without written permission. To ask, message me on Instagram." Federica must confirm she owns the photos (see her note on client consent).
- **Privacy** (h2, small, runs in with the text):
  > I use Google Analytics to count visits and link clicks, and to check whether my Google ads lead to a message, only if you press Accept; until then nothing is sent and no analytics or advertising cookies are set. I do not use it to show you personalised ads. This site has no forms and I collect no names or contact details. Your choice is saved on your device. Google Fonts sees your IP address when the page loads, and my host may keep standard server logs. The Instagram, TikTok and email links go to services with their own privacy policies.
- Note to you (not on the page): this is plain-English drafting, **not legal advice**.

**Consent banner**
> I use Google Analytics to see how this page is used, and to check whether my Google ads lead to messages. It only runs if you accept. [Accept] [Decline]

**404 page** (`404.html`, not indexed): "This page isn't here", one short line and a "Back to the home page" button.

## 5. Design (revised 7 October 2026 to match Federica's Instagram)

Her Instagram is very light cool grey and white, black-and-white photography and one bubblegum pink, with pink serif headlines and pink stars. The first version (bottle green, cream, gold) was replaced.

Tokens (CSS custom properties at the top of `styles.css`):
- `--grey: #EDEDEF` pearl grey page background.
- `--white: #FFFFFF` panels, photo mats, footer.
- `--blush: #FBEAF2` the footer, and a possible band elsewhere. `--pink-soft: #F3B8D2` light pink lines (frame inner line, footer borders).
- `--pink: #EE6FA6` her logo pink: main button fill, logo glow, stars.
- `--rose: #C42E73` deeper pink for all pink text (4.5:1 on grey, 5.3:1 on white). Bright pink is never used for text because it is only 2.4:1 on grey.
- `--ink: #222226` charcoal body text (13.6:1 on grey).
- `--silver: #7A7F8A` outer frame line and secondary button outline (3.4:1 on grey), `--silver-light: #A9ADB6` inner frame line.

Details:
- **Photo frame:** the first frame design again: square corners, a thick outer line (logo pink `#EE6FA6`), a thin inner line (light pink `#F3B8D2`) and a small deep rose star in each corner. Drawn as one tiny inline SVG used as a CSS `border-image` (no extra file to download). Photos sit on a white mat inside it. Used for every photo and in the photo viewer. On phones the photo frames are slimmer (11px) so two photos per row stay large enough.
- **Section titles:** deep rose Didot Bold with a small silver rule and a pink star beneath.
- **Buttons (3D):** a lit top edge, a solid lip underneath and a soft shadow, so they look pressable; on press they sink onto the lip. Primary: pink gradient (`#F47FB2` to `#E8639C`) with charcoal text (at least 5:1 contrast) and a deep-pink lip. Secondary: white-to-pale-grey face with a silver outline and silver lip. A tiny movement on hover and press, switched off for visitors who prefer reduced motion.
- **Logo:** Federica's logo file in a round crop with a soft static pink halo (no flicker).
- **Fonts:** headings use **Didot** (Federica's choice). Didot is a licensed font that is built into Macs, iPhones and iPads, so it shows there with no download. Everyone else gets **Bodoni Moda 400 and 700**, a free lookalike from Google Fonts (downloaded only when Didot is missing). Body text is Jost 400 and 500. One Google Fonts request with `display=swap`, `preconnect`, loaded without blocking the first paint. Showing the real Didot on every device would need a purchased web font licence.
- **Footer:** full-width strip in light pink (`--blush`, `#FBEAF2`): the copyright line with "Cookie choices", then the Copyright and Privacy notes in small type. Social links live in the standard call to action, not in the footer.
- **About:** a light pink box (`--blush`, thin `--pink-soft` border, rounded corners) with Federica's portrait (`assets/about/federica-oval-480.jpg`, 480x600, hidden data removed; the original stays in `originals/`) shown as a 4:5 oval in a logo-pink ring with a thin white and light pink outer ring, plus two small rose stars. It is not a link and never opens in the photo viewer.
- Mobile first at 375px, buttons at least 48px tall, visible 3px rose focus rings, `prefers-reduced-motion` respected.

## 6. SEO

- `<html lang="en-GB">`, unique title and description (section 4), `<link rel="canonical" href="https://pinkrodeotattooclub.co.uk/">`.
- Search snippets (29 Nov 2026): Google was showing the footer Copyright sentence under the Gallery and FAQ results for the brand search. The footer content and the cookie banner carry `data-nosnippet`, so their text is never used as a snippet. Google only honours it on `div`, `span` and `section`, so it sits on the `div` inside the footer (fixed 10 Dec 2026; on the `<footer>` tag it was ignored) (the `#copyright` anchor still works for the image licence data). The Gallery and FAQ meta descriptions now name Pink Rodeo Tattoo Club, so a brand search finds a matching, relevant description: Gallery "Photos of fine line tattoos by Federica Aiello at Pink Rodeo Tattoo Club in North London: lettering, stars, flowers, stamps and more. Tap any photo to see it larger."; FAQ "Answers about fine line tattoos at Pink Rodeo Tattoo Club in North London: cost, pain, healing, aftercare, touch-ups and booking, from tattoo artist Federica Aiello." Google decides snippets itself and updates them after it re-crawls the pages.
- Open Graph (`og:type website`, title, description, url, site name, locale `en_GB`, image) and Twitter tags (`summary_large_image`). The 1200x630 share image is `assets/social-preview.jpg`: the logo on pearl grey with the h1 line.
- JSON-LD `@graph` with **WebSite** (name "Pink Rodeo Tattoo Club", alternateName "Pink Rodeo"; helps Google show the brand as the site name), **Organization** (Pink Rodeo Tattoo Club, url, email, sameAs Instagram and TikTok) and **Person** (Federica Aiello, jobTitle "Tattoo artist", worksFor the Organization, sameAs Instagram and TikTok). No address, no LocalBusiness type. Organization `logo` added when a logo exists.
- Search phrases worked in naturally: fine line tattoo artist North London (title, description, h1), female tattoo artist (first sentence of About), delicate tattoos and tiny tattoo (About), fine line tattoo London (closing heading and description). See "How the search words work" in README.md.
- Images: width, height, descriptive alt, `loading="lazy"` below the fold, every photo also as WebP (about 70% smaller, made with Chrome's encoder at quality 0.8 since `sips` cannot write WebP), offered first through `<picture>` with the JPEG as fallback; the viewer opens the 1400px WebP. Added 14 November 2026: phone speed on the home page went from 86–88 to 98 in Lighthouse. A new photo needs the three JPEG widths plus a WebP copy of each.
- `robots.txt`: allow all, link to sitemap. `sitemap.xml`: the one URL `https://pinkrodeotattooclub.co.uk/` with today's date.

## 7. Analytics and consent

- `script.js` starts with one clearly marked block: `const GA_MEASUREMENT_ID = "G-XXXXXXXXXX";`. The ID is never written into the visible page.
- Consent Mode v2: in `<head>`, a tiny inline script sets `dataLayer`, `gtag()` and `gtag("consent","default", {analytics_storage:"denied", ad_storage:"denied", ad_user_data:"denied", ad_personalization:"denied"})`.
- "Basic" mode: Google's `gtag.js` is only downloaded after the visitor accepts, then `consent update` sets `analytics_storage`, `ad_storage` and `ad_user_data` to granted (changed 29 Nov 2026 so Google Ads can count a GA4 key event that follows an ad click). `ad_personalization` and Google signals stay off, so there are no personalised ads or remarketing audiences. Decline sets all three back to denied and removes `_ga*` and `_gcl*` cookies. The stored choice key is `prtc-analytics-consent-v2`: everyone who chose under the old wording is asked again. This keeps the privacy notice accurate (nothing leaves the browser before consent). Trade-off: no modelled data for people who decline.
- If the ID is still the placeholder, nothing loads at all.
- Choice stored in `localStorage` (wrapped in try/catch). Banner appears only if no choice is stored. "Cookie choices" reopens it.
- Events, set by `data-event` attributes and one delegated click listener:

| Event name | Element | Extra data (`data-location`) |
|---|---|---|
| `click_dm` | "Message me on Instagram" button | `about`, `booking`, `gallery`, `faq`, `sticky` (phone bar) |
| `click_instagram_follow` | "Follow me on Instagram" button and the round Instagram icon; inline link in the FAQ answer | `about`, `booking`, `gallery`, `faq`, `faq-work` |
| `click_email` | round email icon | `booking`, `gallery`, `faq` |
| `click_tiktok` | round TikTok icon | `booking`, `gallery`, `faq` |
| `click_gallery` | Gallery menu link, carousel end card, "See the full gallery" button, FAQ answer link | `menu`, `carousel`, `work`, `faq-work` |
| `click_faq` | FAQ menu link, "See all questions" on the home page | `menu`, `home-faq` |
| `click_book` | Book button in the top bar | `menu` |

Before 14 November 2026 the round icons used `data-location="icons"`; that value is retired.

- Events fire only when consent is granted. All external links open in a new tab with `rel="noopener noreferrer"`, so the visitor keeps the page open.

## 8. Files

```
index.html          the home page (inline critical bits: consent default, JSON-LD)
gallery/index.html  the full gallery page
faq/index.html      the FAQ page
404.html            branded page for addresses that do not exist (not indexed)
ig/, tiktok/, gbp/  tiny redirect pages: clean short links for bios that add the GA4 utm tags (not indexed)
styles.css          design tokens, layout, frames, buttons, banner
script.js           GA ID block, consent logic, event tracking, photo viewer, menu, gallery row arrows, fade-in
robots.txt
sitemap.xml
assets/
  logo/             Federica's logo, cropped square and resized (480px)
  work/             17 photos, each in 640px, 960px and 1400px widths, as JPEG and WebP (the 1400px WebP opens in the viewer)
  about/            Federica's portrait, 480x600, JPEG and WebP
  favicon-48/96/192.png, apple-touch-icon.png   the logo as a round icon (what Google shows beside the result)
favicon.ico         the same icon, at the site root where browsers and Google look first
README.md           plain-English guide
SPEC.md             this document
.gitignore          .DS_Store, editor files, node_modules, originals/
originals/          full-size photos and logo (not committed, not published)
```
No deployment config. The `.com` redirect and host choice are left for later.

## 9. Process

1. **Git** (first use I explain in one sentence: `git init` creates a hidden history book in the folder so every change is saved and can be undone). Small commits: init + .gitignore; SPEC.md; index.html; styles.css; script.js; robots and sitemap; review fixes (two passes); README.
2. **Self-review twice.** Pass 1: list problems against every rule in the brief, fix nothing. Then fix. Pass 2: repeat. You see both lists.
3. **Tests.** Node.js and Homebrew are not installed, so I cannot run Lighthouse myself. I will check by script (title and description length, one h1, heading order, no hidden GA ID, no horizontal scroll at 375px, tap target sizes, contrast maths) and in the in-app browser at 375px. You run Chrome's built-in Lighthouse using my click-by-click steps, and the W3C validator by copy and paste. I report exactly what was and was not tested, and I will not guess scores.
4. **README.md**: preview on your computer (open `index.html` by double-clicking, or a one-line local server with Python), GA4 setup, marking `click_dm` as a key event, Search Console verification by DNS TXT record, adding photos and the "Why I tattoo" text later, deploying once you choose a host.
5. **GitHub.** `gh` is not installed. I give you two options: install the GitHub CLI from cli.github.com and sign in with one command (then I create and push the repo), or create an empty repository on github.com by clicking, and I give you the exact two `git` lines to paste. I will not push anything until you say yes.

## 10. Verification

- Open the site locally in the in-app browser at 375px and at desktop width: layout, buttons, banner, frames, focus rings.
- Console check: no errors, no requests to Google Analytics before Accept.
- A Python script check of every rule in the brief that can be machine-tested.
- Your Lighthouse run: all four categories should be 90 or above on mobile.
- Search Console and GA4 are verified by you after deployment (steps in README).

## 11. What I need from you later

The FAQ answers (`assets/faq.txt`).
