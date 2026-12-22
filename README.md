# Char Dham Taxi

A responsive, statically exported Next.js website for a private Uttarakhand taxi service. Includes a six-stop route guide, 10–12 day itineraries, vehicle comparisons, family check-ins and a WhatsApp quote planner.

## Run locally

Use Node.js 22 and npm. Run `npm ci` and `npm run dev`. Visit http://localhost:3000/.

Copy `.env.example` to `.env.local` and enter the business details before building. All fields are public. The call link uses the WhatsApp number if a separate telephone number is omitted. The default public number for both is +91 6399167668. Update data/site.ts to remove this fallback.

## How enquiries work

The fare buttons open /plan/. The traveller can refine the route, group size, dates, luggage and vehicle, review the editable message, then open WhatsApp and press Send. The operator responds in chat. This export has no database, payment collection, automatic sending or booking confirmation. Closing the page can discard the draft. A WhatsApp click does not establish delivery.

## Verify and deploy

Run `npm run lint`, `npm run typecheck`, then `npm run build`. For browser tests install Python Playwright and Chromium (`python -m pip install playwright` and `python -m playwright install chromium`) then run `npm test`. Tests inspect the WhatsApp URL without sending messages.

Serve the contents of `out/` at the root of an HTTPS static host with directory indexes. For local review use `python3 -m http.server 3000 --directory out`. Opening an individual file from disk skips the root-relative assets. Rebuild after changing any public setting.

See [the launch checklist](LAUNCH_CHECKLIST.md). Edit pricing and trip logic in data/site.ts, page content in data/pages.ts and metadata in data/meta.ts. Photo attribution is available at /sources/.

## GitHub Pages

Run `npm run build:pages` for https://harshaggarwal18.github.io/Kk-Tour-and-Travels/. This sets the Next.js base path and canonical site URL and adds .nojekyll. Publish the contents of out/ including .nojekyll at the root of the gh-pages branch. Changes to main require a fresh build and publication.
