# プロジェクト内容

## 概要

- [Astro](https://astro.build/) を勉強するために、個人的におすすめしたい関東地方の観光スポットを紹介するサイトを作ります。
- 公開先：[https://seadragonstar.github.io/seadragonstar/](https://seadragonstar.github.io/seadragonstar/)

## 主な機能

- **スポット一覧**：写真、アイコン、説明、リンク付きのカードで表示
- **検索**：入力に合わせてカードを絞り込み
  - スペース区切りで複数の単語を指定可能
  - 表示中の言語や全角・半角、大文字・小文字に関係なく検索可能
- **日本語／英語対応**：ページを再読み込みせずに切り替え可能
- **ライト／ダークモード対応**
- **設定の保存**：選んだ言語と表示モードを次回アクセス時にも維持
- **レスポンシブ対応**：スマートフォンでも PC でも見やすいレイアウト

## 開発面

- **スポットを追加しやすい構成**：写真を追加し、`data.json` と `localization.json` を編集するだけで追加可能
- **ビルド時のチェック**：写真や翻訳が足りない場合はビルドを失敗させ、漏れを防止
- **UI テスト**：Playwright で初期表示、検索、言語、表示モードを検証
- **自動デプロイ**：`main` へのプッシュ時に GitHub Actions でテストし、成功した場合のみ GitHub Pages に公開

## 使用技術

- Astro
- TypeScript
- Bootstrap
- Playwright
- GitHub Actions / GitHub Pages

# コードの説明

| ファイル名 | 説明 |
|------------------|---------------------------------------------------------|
| `/src/client.ts` | ブラウザで動くスクリプト。検索での絞り込み、言語の切り替え、ライト／ダークモードの切り替えを担当し、選んだ言語とモードを `localStorage` に保存します。|
| `/src/i18n.ts` | 多言語対応の処理。`t('title.sensoji', 'en')` のようにキーを渡すと、`localization.json` から文字列を取得します。言語の一覧とデフォルト言語（日本語）もここで定義しています。|
| `/src/images.ts` | スポットの ID と同じファイル名の画像を `images/` から探します。見つからない場合はエラーになります。|
| `/src/components/PlaceCard.astro` | 観光スポット1件分のカード。写真、アイコン、タイトル、説明、リンクを表示します。|
| `/src/pages/index.astro` | ページ本体。ナビバー（検索、表示モード、言語）を表示し、`data.json` のスポットをカードとして並べます。|

## 観光スポットの追加

観光スポットを追加したい場合：

1. ID を決めます（例：`ueno-park`）。
2. 写真を `images/ueno-park.jpg` として追加します（png、webp、avif も使えます）。
3. `data.json` に `{ "id": "ueno-park", "icon": "🌸", "link": "https://..." }` を追加します。
4. `localization.json` の `ja` と `en` の両方で、`title` と `description` に `ueno-park` を追加します。

写真または翻訳が足りない場合はビルドが失敗し、該当する ID がエラーメッセージに表示されます。

## コマンド

- `npm install`: 依存パッケージをインストール
- `npm run dev`: ローカルサーバーを http://localhost:4321 で起動
- `npm run build`: 型チェックをして `dist/` にビルド
- `npm test`: ビルドしてから UI テストを実行

## UI検証

[Playwright](https://playwright.dev/) を使い、本番用にビルドしたページを Chromium で検証します。テストは `/tests/index.spec.ts` にあります。

初回のみ、テスト用のブラウザをインストールします：

```sh
npx playwright install chromium
```

その後は `npm test` で実行できます。検証する内容：

- 初期表示：日本語・ライトモードで、すべてのスポットが並ぶ
- 検索：すべての単語に一致するカードだけが表示される
- 検索：表示中の言語や全角・半角に関係なく見つかる
- 検索：該当するスポットがない場合はメッセージが表示される
- 言語：英語に切り替えると、再読み込み後も維持される
- 表示モード：ダークモードに切り替えると、再読み込み後も維持される

## デプロイ

GitHub リポジトリの **Settings > Pages > Source** を **GitHub Actions** に設定します。その後は `main` にプッシュするたびに UI テストが実行され、成功した場合のみ自動でデプロイされます。
