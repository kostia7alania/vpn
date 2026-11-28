# VPN guide

GitHub Pages serves the connection wizard, [documentation](https://kostia7alania.github.io/vpn/guide/) and [help center](https://kostia7alania.github.io/vpn/help/). The page templates live in `worker/`. The same Worker routes are rendered by `scripts/render.mjs` into `_site/`.

Run `npm test` to exercise the Pages build with six synthetic profiles. The checks require Node.js 20+ and run without network access or repository secrets.

The production workflow builds with the six existing `VPN_*` Actions secrets. The resulting page and its profiles are public. Update the workflow secrets to change the profiles. Keep `_site` out of Git and use synthetic profiles for reviews and previews.

Pull requests run the verification job. A push to `main` runs verification and, on success, publishes Pages. After deployment, open the three published pages, check the build number against the workflow run, and verify the regional profile defaults, support and documentation links without opening any profile keys.

The strict routing policy closes direct internet access by default. Keeping local and work access requires explicit routes and DNS rules. Named public direct exceptions require administrator approval. See the sections on direct access, managed gateways, and verification in the user documentation.
