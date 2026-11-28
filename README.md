# VPN guide

GitHub Pages serves the connection wizard and its [user documentation](https://kostia7alania.github.io/vpn/guide/). The source is in `worker/index.js` and `worker/guide.js`. The same Worker routes are rendered by `scripts/render.mjs` into `_site/index.html` and `_site/guide/index.html`.

Run `npm test` to exercise the Pages build with six synthetic profiles. The checks require Node.js 20+ and run without network access or repository secrets.

The production workflow builds with the six existing `VPN_*` Actions secrets. The resulting page and its profiles are public. Update the workflow secrets to change the profiles. Keep `_site` out of Git and use synthetic profiles for reviews and previews.

Pull requests run the verification job. A push to `main` runs verification and, on success, publishes Pages. After deployment, open the published home page and documentation, check the build number against the workflow run, and verify the two regional defaults and the direct and strict documentation links without opening any profile keys.

The strict routing policy closes direct internet access by default. Keeping local and work access requires explicit routes and DNS rules. Named public direct exceptions require administrator approval. See the sections on direct access, managed gateways, and verification in the user documentation.
