const releaseApi = 'https://api.github.com/repos/fredliu168/aiops/releases?per_page=10';
const assetPattern = /xingxun-aiops.*\.(tar\.gz|tgz)$/i;
const note = document.querySelector('#image-release-note');
const link = document.querySelector('#image-download');

fetch(releaseApi, {headers: {Accept: 'application/vnd.github+json'}})
  .then(response => {
    if (!response.ok) throw new Error('release lookup failed');
    return response.json();
  })
  .then(releases => {
    const asset = releases
      .filter(release => !release.draft && !release.prerelease)
      .flatMap(release => release.assets.map(item => ({...item, releaseUrl: release.html_url})))
      .find(item => assetPattern.test(item.name));
    if (asset) {
      link.href = asset.browser_download_url;
      link.hidden = false;
      note.textContent = `已发布：${asset.name} · ${(asset.size / 1024 / 1024).toFixed(0)} MB`;
    } else {
      note.textContent = '尚未发布离线镜像包；可按下方步骤自行构建并导出。';
    }
  })
  .catch(() => { note.textContent = 'Release 查询暂不可用；请打开 GitHub Releases 查看镜像与客户端文件。'; });

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', event => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  });
});
