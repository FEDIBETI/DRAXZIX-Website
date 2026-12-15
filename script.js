const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

// Resolve the newest published DRAXZIX Player release at runtime.
// Old versions remain in the player repository; the website only exposes latest.
async function configureLatestRelease() {
  const downloadLinks = document.querySelectorAll("[data-latest-download]");
  const releaseLinks = document.querySelectorAll("[data-latest-release]");
  const latestPage = "https://github.com/FEDIBETI/DRAXZIX-Player/releases/latest";

  try {
    const response = await fetch(
      "https://api.github.com/repos/FEDIBETI/DRAXZIX-Player/releases/latest",
      { headers: { Accept: "application/vnd.github+json" } }
    );
    if (!response.ok) throw new Error("Latest release lookup failed");

    const release = await response.json();
    const apk = (release.assets || []).find((asset) =>
      asset.name.toLowerCase().endsWith(".apk") &&
      !/unsigned|release-candidate/i.test(asset.name)
    );
    const version = (release.tag_name || release.name || "Latest").replace(/^v/i, "");

    document.querySelectorAll("#latest-version-label").forEach((el) => {
      el.textContent = `V${version} NOW LIVE`;
    });
    document.querySelectorAll("#latest-version-meta").forEach((el) => {
      el.textContent = `V${version} / LATEST STABLE`;
    });
    document.querySelectorAll("#latest-release-version").forEach((el) => {
      el.textContent = version;
    });
    const releaseName = document.querySelector("#latest-release-name");
    if (releaseName) releaseName.textContent = release.name || `DRAXZIX Player V${version}`;
    const releaseSummary = document.querySelector("#latest-release-summary");
    if (releaseSummary) {
      const published = release.published_at ? new Date(release.published_at).toLocaleDateString() : "Recently published";
      releaseSummary.textContent = `Published ${published}. Download the latest APK or open the release notes for full details.`;
    }
    releaseLinks.forEach((link) => {
      link.href = release.html_url || latestPage;
    });

    if (apk) {
      downloadLinks.forEach((link) => {
        link.href = apk.browser_download_url;
        link.textContent = `Download V${version} APK ↗`;
        link.setAttribute("aria-label", `Download DRAXZIX Player V${version} APK`);
      });
    } else {
      downloadLinks.forEach((link) => {
        link.href = release.html_url || latestPage;
        link.textContent = "View latest release ↗";
      });
    }
  } catch (error) {
    // Keep a safe GitHub Releases fallback if the API is temporarily unavailable.
    downloadLinks.forEach((link) => {
      link.href = latestPage;
      link.textContent = "View latest release ↗";
    });
    releaseLinks.forEach((link) => { link.href = latestPage; });
    const label = document.querySelector("#latest-version-label");
    if (label) label.textContent = "LATEST RELEASE ON GITHUB";
  }
}

configureLatestRelease();

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealTargets = document.querySelectorAll(
  ".feature-card, .community-panel, .roadmap-item, .release-card, .discover-copy, .discover-art"
);

if (!reduceMotion && "IntersectionObserver" in window) {
  revealTargets.forEach((element) => element.classList.add("reveal"));
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => observer.observe(element));
}
