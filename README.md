# DRAXZIX Website

The official website for **DRAXZIX Player — Eclipse Edition**.

A responsive static landing page built with HTML, CSS, and vanilla JavaScript. It uses no package manager, build step, or paid hosting service.

## Preview locally

Open `index.html` in a browser, or serve this folder with any static file server.

## Deploy with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Merge website changes into `main`. The workflow in `.github/workflows/pages.yml` deploys automatically.
4. The site is available at:

   https://fedibeti.github.io/DRAXZIX-Website/

## Latest-version downloads

The homepage queries the public GitHub Releases API for the latest DRAXZIX Player release and selects its installable APK asset. If the lookup is unavailable or no APK is attached, it falls back to the latest release page.

Only the newest release is promoted on the website. Older versions and their assets remain available in the **DRAXZIX-Player** repository; this website does not delete or alter them.

The website also lists the project owner and contact address:

- **Owner / Created by:** FEDIBETI
- **Email:** nee65578@gmail.com

## Website sections

- Home and product introduction
- Player features and screenshots
- Internet Archive Discover overview
- Community plugin information and policy
- Development roadmap
- Latest release details and direct APK download

## Project links

- [DRAXZIX Player repository](https://github.com/FEDIBETI/DRAXZIX-Player)
- [Latest Android release](https://github.com/FEDIBETI/DRAXZIX-Player/releases/latest)
- [Player community plugin policy](https://github.com/FEDIBETI/DRAXZIX-Player/blob/main/docs/COMMUNITY_PLUGIN_POLICY.md)

## Notes

- The site is informational; APK files are served by GitHub Releases.
- Roadmap entries are plans, not guarantees.
- Internet Archive availability and playback depend on the individual source item and its access conditions.
- DRAXZIX is an independent project and is not affiliated with or endorsed by Internet Archive or TMDB.

## License

The website source is licensed under the MIT License. Product names, logos, and other project branding remain distinct from the website code license.
