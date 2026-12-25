# Mobile Apps Studio — Agent Guidelines

このリポジトリは、ユーザーがスマホ（Antigravity Mobile / Web）から気軽にモバイル向け Web アプリを作成し、GitHub Pages で即座に動かして共有するためのハブです。

## 公開 URL

- アプリ一覧ハブ: `https://yamamegane.github.io/mobile-apps/`
- 個別アプリ: `https://yamamegane.github.io/mobile-apps/apps/<slug>/`

## 新しいアプリを作るときのルール

1. **配置場所**: 各アプリは `apps/<slug>/` フォルダに配置する（`<slug>` は小文字英数字とハイフンのみ、例: `pomodoro-timer`）。
2. **テンプレート活用**: `apps/_template/` の構成（`index.html`, `style.css`, `app.js`）をベースにし、上部にアプリ一覧へ戻るリンク（`<a href="../../">← 一覧</a>`）を必ず入れる。
3. **スマホ最適化（必須）**:
   - `viewport-fit=cover` と `env(safe-area-inset-*)` を使って iPhone / Android のノッチやホームバーと重ならないようにする。
   - タップ領域は最低 `44px × 44px` 以上、入力欄のフォントサイズは `16px` 以上（iOS Safari の自動ズーム防止）。
   - `prefers-color-scheme` によるライト／ダーク両対応を基本とする。
   - 外部 CDN に依存せず、標準 HTML / CSS / JavaScript で軽快かつオフラインでも動く構成を優先する。
   - ユーザーデータの保存が必要な場合は `localStorage` を使い、キー名に `mobile-apps:<slug>:` プレフィックスを付ける。
4. **アプリ一覧への登録**:
   - ルートの `apps.json` の `apps` 配列の先頭に新しいアプリ情報を追加する（`slug`, `title`, `description`, `icon`, `accent`, `category`, `createdAt`）。
5. **動作確認と公開**:
   - `apps.json` の JSON 構文チェックおよび JS の構文チェック（`node --check`）を行ってからコミットする。
   - ユーザーが公開を望んでいる場合は `git push` まで行う（`main` への直接 push がポリシーで制限される場合はブランチを切って PR を作成し、1タップでマージできる PR リンクを案内する）。
   - 完了報告では、必ず **個別アプリの GitHub Pages URL** と **ハブ URL** をわかりやすく案内する。
