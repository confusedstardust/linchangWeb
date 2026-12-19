# Little Lion Learning pilot

The Singapore pilot lives at `/little-lion/`. The main site's routes and content are unchanged. The pilot uses the Leo and Kiki assets supplied for this project, a local three-step activity, and a link to the already published Little Prince lesson.

Run locally with `npm run dev`, then open `http://localhost:3000/little-lion/`. No login or database is required for the pilot page itself.

For a dedicated subdomain, deploy this repository as a separate app instance and set `LITTLE_LION_HOST` to that subdomain's hostname (without a scheme or port). Point the subdomain at the instance. The Next.js proxy then serves `/little-lion/` at the subdomain root. Keep the existing main-site deployment and its environment variables separate.

Before public release, replace the sample activity with approved English and Chinese course content, confirm brand assets with the partner, and validate the English Agent, account, credits, privacy and payment flows separately. The story studio on this page is a guided preview; it does not call the Agent service.
