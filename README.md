# 冨田久樹のポートフォリオ・職務経歴書

React・TypeScript・Vite・Tailwind CSSで構築し、GitHub Pagesで公開しています。

- 公開サイト: https://hisakeyt.github.io/
- 職務経歴書（日英切替）: https://hisakeyt.github.io/resume/

## ローカルで起動する

Node.js **26.15.0**（`.node-version`参照）とnpmを用意してください。

```sh
npm ci
npm run dev
```

トップページは http://localhost:5173/ 、職務経歴書は http://localhost:5173/resume/ で確認できます。ソースの変更は自動で反映されます。終了は `Ctrl+C` です。

## Dockerで起動する

Docker EngineとDocker Compose（Docker Desktopでも可）が必要です。ホストへのNode.jsのインストールは不要です。

```sh
docker compose up --build
```

http://localhost:5173/ と http://localhost:5173/resume/ にアクセスします。ソースはマウントされ、変更が自動で反映されます。依存関係は専用ボリュームに保存されます。

終了する場合:

```sh
docker compose down
```

依存関係を更新した場合は、イメージと依存関係のボリュームを作り直してください。

```sh
docker compose down --volumes
docker compose up --build
```

DockerでLint・ビルドを実行する場合（ブラウザーテストは下記のローカル手順を使用）:

```sh
docker compose run --rm web npm run lint
docker compose run --rm web npm run build
```

## 検証・ビルド

```sh
npm run lint
npx playwright install chromium
npm test
npm run build
npm run preview
```

ビルド結果は `dist/` に出力されます。プレビューは http://localhost:4173/ で確認できます。

## 内容の更新

- トップページ: `src/locales/top/ja.ts`
- 日本語の職務経歴書: `src/locales/resume/ja.ts`
- 英語の職務経歴書: `src/locales/resume/en.ts`

職務経歴書の印刷ボタンから、ブラウザーの印刷機能でPDFとして保存できます。

## 依存関係の更新

```sh
npm run deps:check
npm run deps:update
npm run deps:audit
```

更新後はLint・テスト・ビルドと画面の表示を確認してください。

## デプロイ

`main`へのプッシュ、またはDeployワークフローの手動実行で、ビルドした `dist/` をGitHub Pagesへデプロイします。リポジトリのSettings → Pagesで、公開元をGitHub Actionsに設定してください。
