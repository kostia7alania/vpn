# VPN guide

The page is published with GitHub Pages. The six profile values are kept in the repository's Actions secrets and are inserted into the published page during the build. The resulting site and its profiles are public.

To update the profiles, change the six `VPN_*` Actions secrets and run the publishing workflow. Never commit the generated `_site` directory.

## Routing and local devices

- «Я в РФ» links to «Авто». «Я за границей» offers «Сингапур напрямую» and «Россия». With «Авто», server-side exceptions leave from the VPN server in Russia. Client-side exceptions leave from the device's current network.
- For a printer or PBX, enter its exact private IPv4 address and download the Amnezia JSON. The browser builds the file locally. Merge it into the existing exclusion list and check the device with the VPN connected. [Amnezia split tunneling](https://docs.amnezia.org/ru/documentation/instructions/vpn-split-tunneling/) · [Windows VLESS routing report](https://github.com/amnezia-vpn/amnezia-client/issues/2581)
- Let Tailscale and NetBird manage their own routes and DNS. When running both, choose a separate NetBird network range before enrolling devices and assign DNS for the work domains only. [Tailscale addresses](https://tailscale.com/docs/reference/reserved-ip-addresses) · [NetBird network range](https://docs.netbird.io/manage/settings/networks)

### Direct egress policy for managed devices

Apply the policy through the endpoint or a managed gateway. Keep it active when the VPN is disconnected.

| Destination | Route |
| --- | --- |
| Approved LAN devices and work resources | LAN or the work VPN |
| Reviewed Russian web destinations | Direct via a gateway that checks the destination hostname |
| Services on the direct-deny list | Block direct access, including from desktop apps |
| Other Internet destinations | VPN, with connections blocked when the VPN is unavailable |

An explicit deny takes precedence over direct exceptions. On managed devices, restrict raw Internet egress so a client cannot bypass the policy using a direct IP, alternative DNS, IPv6, or QUIC. Keep the last approved policy when an update fails. Publish versioned updates after review and test the routes with the VPN connected, disconnected, and after an unexpected drop.

DNS suffixes for the initial review, checked 2026-11-27. Match complete DNS labels and review shared infrastructure separately.

| Service | DNS suffixes | Documentation |
| --- | --- | --- |
| ChatGPT and Codex | `chatgpt.com`, `openai.com`, `oaistatic.com`, `oaiusercontent.com` | [Network requirements](https://help.openai.com/en/articles/9247338-network-recommendations-for-chatgpt-errors-on-web-and-apps) · [Supported countries](https://help.openai.com/en/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories) |
| Claude and Claude Code | `claude.ai`, `claude.com`, `anthropic.com`, `claudeusercontent.com`, `claudemcpcontent.com` | [Network requirements](https://code.claude.com/docs/en/network-config) · [Supported regions](https://www.anthropic.com/legal/supported-regions) |
