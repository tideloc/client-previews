# Build brief - June's Handmade Charms

2026-11-20 · lead 28241 · skill tideloc-site-build · NOT deployed (two QC fails, see Known issues). Local preview http://localhost:4321/cold/june-s-handmade-charms/v2/ · screenshots in ~/tideloc/site-builds/june-s-handmade-charms/review/ · auto concept A is live at https://staging.tideloc.com.au/cold/june-s-handmade-charms/concept-a/

## Who this is for
June Murphy, June's Handmade Charms, Moonee Ponds VIC. In her words: "I make charms for phones bookmarks bags keychains". Quick brief on portal /start, 19 Nov 2026: sells online yes, bookings no, logo not yet, style Friendly, Cool, Earthy, Trustworthy, Light.

## What the site has to make happen
Get a browser into the shop. Primary CTA "Shop the charms". Secondary: message June.

## Verified on 2026-11-20
- No website, Facebook, Instagram, Etsy, Madeit or Google listing found under the business name (pipeline check 19 Nov plus three searches 20 Nov). Instagram and TikTok were not searched while logged in, so a personal-name account could still exist.
- ABN lookup from the pipeline: a sole trader "MURPHY, JUNE EILEEN", VIC 3039, active from 6 Nov 2026, not GST registered. Name and postcode match; that is circumstantial, not confirmed.
- Reading: a brand-new, one-person, hobby-scale business with no audience yet. Likely candidate identity only.

## Pricing: what she was shown and what I would offer instead
What she saw: the quiz told her "Site + Shop (From $109/mo)". That is the old price; the CRM quiz change to $59 was never deployed. The current public offer is $59 a month plus $150 setup, plus Shopify Basic on her own account.

What that costs her: $59 + Shopify Basic $56 a month ($42 if paid yearly) = $115 a month, about $1,530 in year one. Shopify's card rate is 1.75% + 30c a sale.

Why it does not fit: nobody knows her prices yet, so assume a $12 charm (a comparable Melbourne maker's bag charm sells at $30, so hers may sit between). On $12 the fees take 51c, and she has to sell about 10 charms every month before materials, postage or her own time just to cover the fixed $115. She registered two weeks ago and has no following.

Recommended offer, "Site + Shop, no Shopify":
- $59 a month to Tideloc and the same $150 setup. Nothing else fixed.
- Checkout runs on Square's free plan in her own name: no monthly fee, 2.2% a sale, no 30c. On a $12 charm that is 26c.
- Break-even drops to about 5 charms a month.
- Square also gives her a free card reader app for market stalls, with the same stock list.
- Same 20-product limit and one ticket a month as now. Shopify stays as the step up when she needs discount codes, Afterpay or more than 20 products. On small orders Shopify never wins on fees, so the move is for features, not savings.
- Offer the yearly price ($590) as the cheaper way in.

What I have not verified: I have not built a Tideloc site on Square checkout links, so the first one needs a test of postage settings and how the hand-off to Square's checkout looks. Fee figures are from Square's and Shopify's Australian pricing pages via search on 20 Nov 2026; Stripe is the alternative at about 1.7% + 30c.

Worth asking before quoting anything: what she charges and how many she sells now. If the answer is "a few a month to friends", $59 a month is still most of her takings and the honest advice is a market stall or Etsy first.

## Decisions in the build
- Three pages, not five. Home, Shop, Message June. No About page: one sentence of real content cannot fill one without inventing a story.
- Nothing invented. Concept A says made to order, custom colours, posted around Australia and pick-up; none of that came from June. This build drops all of it. Listings are labelled "Sample" with no names or prices.
- Her phone and Gmail are not on the page. She is a sole trader working from home and staging is public. The form is the only contact route.
- Photos are generated stand-ins and say so in the top strip, the shop intro, each tile and the footer. They show beaded charms, which is a guess at her materials.
- Colour and type are a proposal. No brand exists. Deep green, marigold and clay on bone come from her words Earthy, Friendly, Trustworthy, Light; Bricolage Grotesque is the friendly, slightly odd face for Cool. I avoided the blush, kraft and script look that most handmade sites share (and that concept A uses).
- The one idea: charms hang, so the four kinds hang from a cord as arch-shaped photos, and the header mark is three beads.
- Her own sentence is the biggest type on the site, on a marigold band.
- Shop tiles each carry "Ask June about this one", which pre-fills the form, because there is no checkout until products and a payment route exist.

## Brand tokens (all assumed)
- Palette: #24443A primary, #E9A93B accent, #C9643F secondary, #F3EEE3 ground, #1E2A26 ink
- Type: Bricolage Grotesque / Instrument Sans
- Logo: none. Text wordmark and a three-bead mark made for the example.

## Imagery
0 first-party photos. 12 Gemini generations (the build cap), 9 in use: gen-hero, gen-phone-1/2/3, gen-bookmark-2, gen-bag-1/2, gen-key-1, gen-bench. No stock.

## Questions for June
1. Do you have an Instagram, TikTok, Etsy or market stall I can look at?
2. What are the charms made from, and can you send photos of them?
3. How many different charms, and what do you charge?
4. How many do you sell now, and where?
5. Do you take custom orders? Do you post, and what does postage cost? Pick-up?
6. How do you want customers to reach you publicly?
7. Is it just you making them, in Moonee Ponds?

## Known issues
- Independent QC failed twice. Round 1: unsupported claims, mismatched photos, duplicated sections (all fixed). Round 2: two off-palette whites (fixed after the round), and taste findings that stand: no object built from real data, thin against the portfolio sites, the shop is one uniform grid with a lone tile on its last row, and on a phone the hero's Shop button sits just below the first screen (the header one is in view).
- The thinness is the content, not the layout: one sentence from the client. It fills out once questions 2 to 5 are answered.
- Not run because the build was not deployed: the static gate, CRM Option B registration.
- The final brand fixes were re-shot but not re-reviewed by QC.
