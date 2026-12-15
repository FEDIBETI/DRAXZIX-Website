# DRAXZIX Website

The official website for **DRAXZIX Player — Eclipse Edition**.

A responsive, static landing page built with HTML, CSS, and vanilla JavaScript. It uses no package manager, build step, or paid hosting service.

## Preview locally

Open `index.html` in a browser, or serve this folder with any static file server.

## Deploy with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Merge the website into `main`. The workflow in `.github/workflows/pages.yml` will deploy it automatically.
4. When the deployment finishes, the site will be available at:

   https://fedibeti.github.io/DRAXZIX-Website/

## Current player release

The website dynamically checks the latest published DRAXZIX Player GitHub Release and links directly to its installable APK asset. Only the newest release is promoted on the website; older releases remain available in the DRAXZIX Player repository.

V1.2.0 adds personal library features, series organization, player refinements, an improved metadata-only Community Plugin Hub, and Public Domain Cinema. TMDB metadata integration is planned for V1.3.0.

## Latest-version downloads\n\nThe homepage queries the public GitHub Releases API for the latest DRAXZIX Player release and selects its installable APK asset. If the lookup is unavailable or no APK is attached, it falls back to the latest release page. This keeps the website focused on the newest version without deleting or hiding older releases from the player repository.\n\nThe site also lists the project owner and contact address: **FEDIBETI** · nee65578@gmail.com.\n\n## Website sections

- Home and product introduction
- Player features
- Internet Archive Discover overview
- Community plugin information and policy
- Development roadmap
- Latest-release highlights and dynamically resolved direct APK download

## Project links

- [DRAXZIX Player repository](https://github.com/FEDIBETI/DRAXZIX-Player)
- [Latest Android release](https://github.com/FEDIBETI/DRAXZIX-Player/releases/latest)
- [Player community plugin policy](https://github.com/FEDIBETI/DRAXZIX-Player/blob/main/docs/COMMUNITY_PLUGIN_POLICY.md)

## Notes

- The site is informational; downloads are served by GitHub Releases.
- Roadmap entries are plans, not guarantees.
- Internet Archive availability and playback depend on the individual source item and its access conditions.
- DRAXZIX is an independent project and is not affiliated with or endorsed by Internet Archive or TMDB.

## License

The website source is licensed under the MIT License. Product names, logos, and other project branding remain distinct from the website code license.
