(() => {
  const timeline = document.getElementById('timeline');
  const noResults = document.getElementById('no-results');
  const searchInput = document.getElementById('search');
  const filterBtns = document.querySelectorAll('.filter-btn');

  let activeFilter = 'all';
  let searchQuery = '';

  const platformLabels = {
    devto: 'DEV.to',
    github: 'GitHub',
    youtube: 'YouTube',
    aws: 'AWS',
    instagram: 'Instagram',
    'community-aws': 'community.aws',
    linkedin: 'LinkedIn'
  };

  const typeLabels = {
    blog: '📝 Blog',
    repo: '📦 Repo',
    video: '🎬 Video',
    talk: '🎤 Talk',
    social: '📸 Social'
  };

  function formatDate(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function getYear(dateStr) {
    return dateStr.substring(0, 4);
  }

  function renderCard(item) {
    const tags = (item.tags || []).map(t => `<span class="tag">${t}</span>`).join('');
    const meta = item.meta || {};

    let extras = '';
    if (item.platform === 'github' && item.type === 'repo') {
      extras = `<div class="repo-stats">
        ${meta.language ? `<span>● ${meta.language}</span>` : ''}
        <span>⭐ ${meta.stars ?? 0}</span>
        <span>🍴 ${meta.forks ?? 0}</span>
      </div>`;
    }
    if (meta.duration) {
      extras += `<div class="repo-stats"><span>⏱ ${meta.duration}</span></div>`;
    }

    return `<article class="card" data-type="${item.type}" data-platform="${item.platform}">
      <div class="card-header">
        <span class="platform-badge ${item.platform}">${platformLabels[item.platform] || item.platform}</span>
        <span class="card-date">${formatDate(item.date)}</span>
        <span class="card-type">${typeLabels[item.type] || item.type}</span>
      </div>
      <h3 class="card-title"><a href="${item.url}" target="_blank" rel="noopener">${item.title}</a></h3>
      ${item.description ? `<p class="card-description">${item.description}</p>` : ''}
      ${tags ? `<div class="card-tags">${tags}</div>` : ''}
      ${extras}
    </article>`;
  }

  function render() {
    const filtered = CONTENT
      .filter(item => {
        if (activeFilter !== 'all' && item.type !== activeFilter) return false;
        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          const searchable = [item.title, item.description, ...(item.tags || []), item.platform].join(' ').toLowerCase();
          if (!searchable.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date));

    if (filtered.length === 0) {
      timeline.innerHTML = '';
      noResults.hidden = false;
      return;
    }

    noResults.hidden = true;
    let html = '';
    let currentYear = '';

    for (const item of filtered) {
      const year = getYear(item.date);
      if (year !== currentYear) {
        currentYear = year;
        html += `<div class="year-separator">${year}</div>`;
      }
      html += renderCard(item);
    }

    timeline.innerHTML = html;
  }

  // Event listeners
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      render();
    });
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    render();
  });

  // Initial render
  render();
})();
