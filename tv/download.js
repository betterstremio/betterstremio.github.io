const download = document.getElementById('tv-download');
const releaseInfo = '../updates/io.github.betterstremio.origin/android.apk.json';
const universalApk = /^https:\/\/github\.com\/betterstremio\/origin\/releases\/download\/v[^/]+\/io\.github\.betterstremio\.origin_[^/]+_android\.apk$/;

async function updateDownload() {
  try {
    const response = await fetch(releaseInfo);
    if (!response.ok) return;

    const { ipkUrl } = await response.json();
    if (universalApk.test(ipkUrl)) download.href = ipkUrl;
  } catch {
    // Keep the working release link in the HTML if the update feed is unavailable.
  }
}

updateDownload();
