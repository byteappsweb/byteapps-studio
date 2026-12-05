# Prototype Instructions

## Project location

- The canonical checkout is `/Volumes/SSD/Codex/OfficialWebsite`. Keep the studio website source, assets, build configuration, and Git history together in this directory.
- `/Volumes/SSD/Codex/ByteAppsStudio` is a compatibility symlink to the canonical checkout.
- Production hosting uses the Cloudflare Pages project `byteapps-studio`, serving `https://byteapps.studio`. Publish the studio website to that project.

## Product direction

- The website and local project name is ByteApps Studio. The support email is `support@byteapps.studio`. Each homepage app entry opens its own ByteApps Studio product page.
- The footer contains policy and resource links. Keep Apps, App Store, Support, and Pricing navigation in their existing sections.
- On app product pages, put policy links in the shared website footer. Keep the product support/contact section. For DeskWidgets and Desktop Organizer, show the app's own Privacy Policy, Terms of Use, and FAQ in that footer.
- Keep the three app product pages visually consistent and compact: a small icon/name identity, one clear headline, a primary action, an early full-width product preview, a simple feature grid without decorative numbering, and a concise support row. Use the same content width and aligned section spacing. Avoid oversized repeated headings and excessive empty space. On narrow product pages, the All apps breadcrumb provides app navigation; keep Pricing and Support visible in the compact header.
- The Gmail product page hero uses one complete, full-width app screenshot. Do not layer a second window behind it: the repeated application toolbar was visually redundant (feedback 2026-10-16).
- The DeskWidgets product page shows its screenshots in a single, full-width hero carousel. Start with the monochrome screenshot and keep the controls understated, with arrows and position dots below the image.
- Keep the DeskWidgets hero to its identity, short headline, App Store download, and purchase note. Use a compact grid of feature icons with one short line of copy each below the carousel.
- Header Support and Talk to the studio share the support email `support@byteapps.studio` and subject `ByteApps Studio Support`. Attempt the visitor's default email client and show a contact dialog with webmail and copy-address options so browsers without a mail handler still respond to the click.
- Terms of Service (`/terms`), Privacy Policy (`/privacy`), and Refund Policy (`/refunds`) are the shared studio policy pages, with `support@byteapps.studio` as their contact. DeskWidgets and Desktop Organizer use product-specific Privacy Policy, Terms of Use, and bilingual FAQ pages rebuilt from their corresponding ByteApps Super documents. Link to those resources on ByteApps Studio and preserve the original content and contact addresses.
- Keep `/pricing` accessible from the header only and render it as standalone HTML for domain review. List only DeskWidgets and Desktop Organizer. Use their current regular US prices in USD, confirmed against the active regular-price product IDs and US pricing schedules in App Store Connect. Public App Store in-app purchase lists mix regular, discounted, and legacy products; do not select prices from that list without matching product IDs. Local StoreKit test prices and UI fallback strings are not evidence of current live prices. Annual plans have a 7-day free trial and monthly plans a 3-day free trial. Lifetime plans are one-time purchases. Keep billing and renewal terms explicit; website checkout requires a separate payment integration.
- The user confirmed that products marked with the number `3` are the latest live products. For both pricing-page apps, verify all three plans against those latest products and their current US regular prices. Do not use older product groups or Base reference products merely because a local app checkout still points to them.
- The site is now the ByteApps Studio portfolio rather than a single-product landing page. Lead with the independent studio and showcase DeskWidgets, Desktop Organizer, and Desktop for Gmail +Google Apps using real product imagery. Do not list ClearToday on the studio site.
- The World Clock page showcases actual clock faces at their native proportions and includes visual previews of the city tools.
- Keep the public product split accurate: DeskWidgets, Desktop Organizer, and Desktop for Gmail +Google Apps are Mac apps.
- Product screenshots must fill their visual frames edge to edge on desktop and mobile; do not add colored left or right gutters around the screenshots.
- Homepage product icons must remain square at their designed desktop and mobile sizes. Prevent the icon link from shrinking beside long product names, and let the adjacent title wrap instead (reported 2026-10-16).
- Use the current GmailMac product identity from the app project: the public name is `Desktop for Gmail +Google Apps`, and the website icon should be sourced from `Resources/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png`.
- Desktop for Gmail +Google Apps has its own product page at `/desktop-for-gmail`. Its homepage product name, icon, screenshot, and action link open that page, which includes concrete feature descriptions, support contact, and links to the studio-wide privacy, terms, and refund policies. Render this route as standalone HTML too.
- DeskWidgets and Desktop Organizer (桌面整理大师) also have independent product pages at `/deskwidgets` and `/desktop-organizer`, with the same support and policy access. Render both as standalone HTML. Homepage product names, icons, screenshots, and action links open these pages.
- DeskWidgets and Desktop Organizer are released Mac apps. Their primary product-page actions and pricing-page Get actions open the verified Apple listings: DeskWidgets `id6446226257` and Desktop Organizer `id6504022609` (checked against Apple listings and the matching Shenzhen Chengsi developer on 2026-10-15). Use a single App Store download action on the DeskWidgets product page. Keep `https://www.desktoporganizer.app/` as the secondary action on the Desktop Organizer product page. Do not label these two apps as coming soon.

- The selected visual target is the bright, editorial Option 1: a crisp white Mac landing page with centered product messaging and layered native app windows.
- The selected ByteApps Studio logo (2026-10-15) is a standalone orange fruit with one dark-green leaf and five citrus-segment cutouts, with no letter B or any other letters inside the mark. Use it in the shared header, footer, favicon, and touch icon across every website route. Keep the studio name separate as the wordmark, and keep each product's own app icon. This replaces the earlier red mail AppIcon studio branding.
- The approved visual reference is `docs/branding/orange-logo-approved.png`; production transparent assets are in `public/assets/brand/`. Preserve the selected fruit silhouette, leaf and five cutouts when producing future sizes or variants.
- Logo feedback after publication (2026-10-15): the user feels the current orange mark does not look refined enough. Explore a more restrained, polished orange-fruit identity with simpler geometry and fewer small details; retain the no-letters rule. The published mark remains the current asset while a refined direction is being selected.
- Latest logo direction (2026-10-15): the user rejected the subsequent refinement rounds and explicitly asked to emulate Apple's logo. Use a bold, carefully balanced single-color fruit silhouette, minimal details and strong small-size recognition as the new visual direction; retain the orange subject and no-letter mark. Explore this direction before replacing the live assets.
- Website imagery must use sanitized demo content; never publish screenshots containing real inbox data or account details.
- Keep product copy concise and concrete: multiple Gmail accounts, Google apps in one window, attachment/download management, print or save PDF, light/dark modes, app lock, and menu bar access.

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.
