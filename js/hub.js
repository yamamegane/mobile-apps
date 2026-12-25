(() => {
  const searchInput = document.getElementById('searchInput');
  const categoryBar = document.getElementById('categoryBar');
  const statusBar = document.getElementById('statusBar');
  const appGrid = document.getElementById('appGrid');

  let allApps = [];
  let activeCategory = 'すべて';
  let query = '';

  function hexToSoftBg(hex) {
    if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) return 'var(--accent-soft)';
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, 0.16)`;
  }

  function renderCategories() {
    const categories = ['すべて', ...new Set(allApps.map((a) => a.category || 'その他'))];
    categoryBar.innerHTML = '';

    for (const cat of categories) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip';
      btn.role = 'tab';
      btn.textContent = cat;
      btn.setAttribute('aria-selected', String(cat === activeCategory));
      btn.addEventListener('click', () => {
        activeCategory = cat;
        renderCategories();
        renderApps();
      });
      categoryBar.appendChild(btn);
    }
  }

  function renderApps() {
    const q = query.trim().toLowerCase();
    const filtered = allApps.filter((app) => {
      const matchCat = activeCategory === 'すべて' || (app.category || 'その他') === activeCategory;
      const haystack = `${app.title} ${app.description} ${app.category || ''} ${app.slug}`.toLowerCase();
      const matchQuery = !q || haystack.includes(q);
      return matchCat && matchQuery;
    });

    statusBar.textContent = `${filtered.length} 件のアプリ`;
    appGrid.innerHTML = '';

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = '条件に一致するアプリがありません。スマホの Antigravity から新しいアプリを追加しましょう！';
      appGrid.appendChild(empty);
      return;
    }

    for (const app of filtered) {
      const card = document.createElement('a');
      card.className = 'app-card';
      card.href = `./apps/${encodeURIComponent(app.slug)}/`;
      card.style.setProperty('--card-accent-bg', hexToSoftBg(app.accent));

      const head = document.createElement('div');
      head.className = 'app-card-head';

      const icon = document.createElement('div');
      icon.className = 'app-icon';
      icon.textContent = app.icon || '📱';

      const meta = document.createElement('div');
      meta.className = 'app-meta';

      const title = document.createElement('h2');
      title.className = 'app-title';
      title.textContent = app.title;

      const tagRow = document.createElement('div');
      tagRow.className = 'app-tag-row';

      const cat = document.createElement('span');
      cat.className = 'app-category';
      cat.textContent = app.category || 'その他';

      tagRow.appendChild(cat);
      if (app.createdAt) {
        const date = document.createElement('span');
        date.textContent = app.createdAt;
        tagRow.appendChild(date);
      }

      meta.append(title, tagRow);
      head.append(icon, meta);

      const desc = document.createElement('p');
      desc.className = 'app-desc';
      desc.textContent = app.description || '';

      const action = document.createElement('div');
      action.className = 'app-action';
      action.innerHTML = '<span>アプリを開く</span><span aria-hidden="true">→</span>';

      card.append(head, desc, action);
      appGrid.appendChild(card);
    }
  }

  async function init() {
    try {
      const res = await fetch('./apps.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      allApps = Array.isArray(data.apps) ? data.apps : [];
      renderCategories();
      renderApps();
    } catch (err) {
      statusBar.textContent = 'アプリ一覧の読み込みに失敗しました';
      appGrid.innerHTML = `<div class="empty-state">apps.json を読み込めませんでした (${err.message})</div>`;
    }
  }

  searchInput.addEventListener('input', (e) => {
    query = e.target.value;
    renderApps();
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  init();
})();
