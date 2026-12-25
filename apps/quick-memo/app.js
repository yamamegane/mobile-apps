(() => {
  const STORAGE_KEY = 'mobile-apps:quick-memo:v1';
  const form = document.getElementById('addForm');
  const input = document.getElementById('memoInput');
  const list = document.getElementById('memoList');
  const countLabel = document.getElementById('countLabel');
  const clearDoneBtn = document.getElementById('clearDoneBtn');

  let items = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (Array.isArray(parsed)) return parsed;
    } catch {}
    return [
      { id: 'welcome-1', text: '次に作りたいアプリのアイデアをここにメモしてみよう', done: false },
      { id: 'welcome-2', text: 'タップで完了チェック、×で削除できます', done: false }
    ];
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }

  function render() {
    const remaining = items.filter((it) => !it.done).length;
    countLabel.textContent = items.length ? `残り ${remaining} 件 / 合計 ${items.length} 件` : 'メモはまだありません';
    list.innerHTML = '';

    if (items.length === 0) {
      const li = document.createElement('li');
      li.className = 'empty';
      li.textContent = '上の入力欄からメモを追加できます';
      list.appendChild(li);
      return;
    }

    for (const item of items) {
      const li = document.createElement('li');
      li.className = `memo-item${item.done ? ' done' : ''}`;

      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'memo-toggle';
      toggle.setAttribute('aria-label', item.done ? '未完了に戻す' : '完了にする');
      toggle.textContent = item.done ? '✓' : '';
      toggle.addEventListener('click', () => {
        item.done = !item.done;
        save();
        render();
      });

      const text = document.createElement('span');
      text.className = 'memo-text';
      text.textContent = item.text;

      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'delete-btn';
      del.setAttribute('aria-label', '削除');
      del.textContent = '×';
      del.addEventListener('click', () => {
        items = items.filter((it) => it.id !== item.id);
        save();
        render();
      });

      li.append(toggle, text, del);
      list.appendChild(li);
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    items.unshift({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, text, done: false });
    input.value = '';
    save();
    render();
  });

  clearDoneBtn.addEventListener('click', () => {
    items = items.filter((it) => !it.done);
    save();
    render();
  });

  render();
})();
