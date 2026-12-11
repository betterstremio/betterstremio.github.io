const download = document.querySelector('[data-release-feed]');
const releaseAsset = /^https:\/\/github\.com\/betterstremio\/origin\/releases\/download\/v[^/]+\/io\.github\.betterstremio\.origin_[^/]+$/;

async function updateDownload() {
  try {
    const response = await fetch(download.dataset.releaseFeed);
    if (!response.ok) return;

    const { ipkUrl } = await response.json();
    if (typeof ipkUrl === 'string' && releaseAsset.test(ipkUrl) && ipkUrl.endsWith('_' + download.dataset.packageSuffix)) {
      download.href = ipkUrl;
    }
  } catch {
    // Keep the working release link in the HTML if the update feed is unavailable.
  }
}

updateDownload();
