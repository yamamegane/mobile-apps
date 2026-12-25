# 📱 Mobile Apps Studio

スマホから **Google Antigravity** で作成したモバイル向け Web アプリ（PWA対応）をまとめて公開・共有するリポジトリです。

- **アプリ一覧ハブ（GitHub Pages）**: https://yamamegane.github.io/mobile-apps/

## スマホからの使い方

1. **Antigravity Mobile**（または https://antigravity.google.com）でプロジェクト「スマホアプリ開発」を開く
2. チャットで作りたいアプリを伝える（例：「割り勘計算アプリを作って公開して」「ポモドーロタイマーを追加して」）
3. Antigravity が `apps/<slug>/` にアプリを作成し、`apps.json` に登録して GitHub に共有
4. 数十秒〜1分ほどで GitHub Pages に反映され、スマホのブラウザからすぐ使えます

> 💡 iPhone（Safari）なら「共有 → ホーム画面に追加」、Android（Chrome）なら「メニュー → アプリをインストール」でホーム画面からネイティブアプリのように起動できます。

## ディレクトリ構成

```text
.
├── index.html                        # アプリ一覧ハブ（PWA対応）
├── apps.json                         # ハブに表示するアプリ一覧
├── manifest.json / sw.js             # PWA マニフェスト & Service Worker
├── AGENTS.md                         # Antigravity 向け開発ルール
├── .agents/skills/create-mobile-app/ # 新規アプリ作成スキル
└── apps/
    ├── _template/                    # 新規アプリ用スターターテンプレート
    └── quick-memo/                   # サンプルアプリ（クイックメモ）
```
