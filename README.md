# Char Dham Taxi

A responsive, statically exported Next.js website for a private Uttarakhand taxi service. Includes a six-stop route guide, 10–12 day itineraries, vehicle comparisons, family check-ins and a WhatsApp quote planner.

## Run locally

Use Node.js 22 and npm. Run `npm ci` and `npm run dev`. Visit http://localhost:3000/.

Copy `.env.example` to `.env.local` and enter the business details before building. All fields are public. Phone and WhatsApp are independent. The default public number for both is +91 6399167668. Use the public settings in data/business.json.

## How enquiries work

The homepage route picker shares its choices with the quote panel. Quick WhatsApp opens a draft directly. The detailed option carries the itinerary, rest days, group size and vehicle to /plan/. The traveller can refine the route, group size, dates, luggage and vehicle, review the editable message, then open WhatsApp and press Send. The operator responds in chat. This export has no database, payment collection, automatic sending or booking confirmation. Closing the page can discard the draft. A WhatsApp click does not establish delivery.

## Verify and deploy

Run `npm run lint`, `npm run typecheck`, then `npm run build`. For browser tests install Python Playwright and Chromium (`python -m pip install playwright` and `python -m playwright install chromium`) then run `npm test`. Tests inspect the WhatsApp URL without sending messages.

Serve the contents of `out/` at the root of an HTTPS static host with directory indexes. For local review use `python3 -m http.server 3000 --directory out`. Opening an individual file from disk skips the root-relative assets. Rebuild after changing any public setting.

See [the launch checklist](LAUNCH_CHECKLIST.md). Edit fleet and trip logic in data/site.ts, page content in data/pages.ts and metadata in data/meta.ts. Photo attribution appears in the homepage footer and at /sources/.

## GitHub Pages

Run `npm run build:pages` for https://harshaggarwal18.github.io/Kk-Tour-and-Travels/. This sets the Next.js base path and canonical site URL and adds .nojekyll. Publish the contents of out/ including .nojekyll at the root of the gh-pages branch. Changes to main require a fresh build and publication.

## Story and planning

The homepage adapts the [Darshan first design](https://github.com/HarshAggarwal18/Char-Dham-Yatra/tree/377cc47) supplied by the owner. The server renders story/home.html with the fleet and operator details from data/site.ts. Keep the template trusted and escape any new configurable values. public/js/main.js handles temple navigation, map scrolling, and quote selection. The 40-second film loads only when opened. The interactive map illustrates the drive and trek and is unsuitable for navigation.

For the Pages build, run `BASE_PATH=/Kk-Tour-and-Travels npm test`. To exercise just the story, film and handoff use `BASE_PATH=/Kk-Tour-and-Travels QUICK=1 npm test`.

## Moving to a custom domain

Set NEXT_PUBLIC_SITE_URL to the final HTTPS origin without a trailing slash and leave NEXT_PUBLIC_BASE_PATH empty. Run `npm run build` and `npm test`. Publish out/ at the web root. The GitHub project export contains a repository prefix and must be rebuilt for a custom domain. If using GitHub Pages, verify domain ownership in GitHub first, configure the custom domain under Pages, follow the DNS instructions there, retain the CNAME file and .nojekyll on the publication branch, and enforce HTTPS after certificate issuance. Check /sitemap.xml, /robots.txt, /plan/ and a shared link before announcing the move.

## Business settings

The shared public data in data/business.json drives the contact information, rate cards, planner, terms and WhatsApp drafts. Do not put secrets here. Keep vehicles in ascending order of group size. The first five are the small sedan, Ertiga, Crysta and two Traveller sizes. For Haridwar, the estimator multiplies the low and high daily amounts by trip duration. Standard trips use the selected number of days. Other pickup cities and custom routes require a written quote. Set showPrices to false to hide rates on the customer site.

The initial rates are suggested planning ranges based on [Shiv Ganga's Haridwar cab table](https://www.shivgangatravels.com/cabs) and [Char Dham Tour's rentals](https://www.chardhamtour.in/). Ertiga and the two Traveller brackets are editorial estimates. Advertised inclusions differ. Recheck operator costs before giving a binding quote. Payment and refund terms are confirmed separately with each booking.

## Live owner access

Open /admin/ and select a setting. Copy the new value. Sign into GitHub as the owner and open the linked publisher. Click Run workflow, choose the protected publication branch gh-pages, select the matching field, paste the value and run once. The main branch cannot deploy under the current environment rules. To apply several edits made in data/business.json on main, run republish on gh-pages with a blank value. Verify the deployment and reload /business.json. Restore an earlier setting by entering the previous public value from Git history. Never enter personal lead data or credentials in the workflow. Changes are public.

Preserve .github/workflows/settings.yml in the publication branch during manual deployments. Keep both copies of the workflow in sync. When using another provider connect its production build to main with the correct site URL and root base path. GitHub Pages only updates its own deployment.
