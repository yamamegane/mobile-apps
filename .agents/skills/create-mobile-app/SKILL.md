---
name: create-mobile-app
description: 新しいスマホ向け Web アプリを apps/<slug>/ に作成し、apps.json へ登録して GitHub Pages に公開する手順。ユーザーが「〇〇アプリを作って」「新しいツールを追加して」などと依頼したときに使用する。
---

# Create Mobile App Workflow

## 手順

1. **要件の確認と slug 決定**
   - アプリの目的・必要な操作をシンプルに整理し、URL 用の `<slug>`（例: `habit-tracker`）を決める。
   - スマホ片手操作で気持ちよく使える最小・明快な UI を設計する。

2. **アプリの作成 (`apps/<slug>/`)**
   - `apps/_template/` を参考に `apps/<slug>/index.html`, `style.css`, `app.js` を作成する。
   - 共通アイコン（`../../icons/icon.svg`, `../../icons/icon-180.png`）と、ハブへ戻るボタン（`../../`）を含める。
   - `100dvh`、`safe-area-inset-*`、入力欄 `font-size: 16px` 以上、ボタン最小 `44px`、`prefers-color-scheme` 対応を守る。

3. **ハブへの登録 (`apps.json`)**
   - `apps.json` の `apps` 配列の先頭に以下フォーマットで追加する:
     ```json
     {
       "slug": "<slug>",
       "title": "アプリ名",
       "description": "スマホで何ができるか1〜2行で説明",
       "icon": "✨",
       "accent": "#38bdf8",
       "category": "ツール",
       "createdAt": "YYYY-MM-DD"
     }
     ```

4. **検証**
   - `jq . apps.json > /dev/null` で JSON 構文を確認する。
   - `node --check apps/<slug>/app.js` で JS の構文エラーがないことを確認する。

5. **GitHub への共有・公開**
   - `git status` と `git diff` を確認してコミットする。
   - `main` へ push できる場合はそのまま push し、制限されている場合はブランチ `feat/<slug>` へ push して `gh pr create` で PR を作成する。
   - 公開 URL `https://yamamegane.github.io/mobile-apps/apps/<slug>/`（反映まで数十秒〜1分ほどかかる旨）をユーザーに伝える。
