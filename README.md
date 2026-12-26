# 42tokyo-stats-website

> [!NOTE]
> このプロジェクトはメンテナンスを終了しています。
> デモは閲覧用に公開しており、表示されるデータはすべて架空のものです。

**デモ: https://42tokyo-stats.vercel.app/demo** (ログイン不要)

[![デモページの画面](docs/demo.png)](https://42tokyo-stats.vercel.app/demo)

## 概要

42Tokyoの学生の進捗を可視化するダッシュボードです。
42 APIから集めたデータを集計し、学生数の推移、レベル分布、生存率などをグラフで表示します。

学生向けの公開は2025年1月に終了しました。42 APIの利用規約に沿って運用を続けるには、構成を大幅に変更する必要があったためです。

### 使用技術

TypeScript / Next.js / React / MUI / Highcharts / Google Cloud Storage / Vercel

### アーキテクチャ図

公開していた当時の構成です。データの収集には、別途作成したCloud Functionsを使用していました。

![architecture](docs/architecture.png)

## スタートガイド

ログインとAPIのコードは削除しています。公開していた当時のコードと構築手順は、[削除前のコミット](https://github.com/nafuka11/42tokyo-stats-website/tree/5d22125b) で確認できます。

### デモページを表示する

```bash
yarn install
yarn dev
```

`http://localhost:3000/demo` でデモページを表示します。環境変数の設定は不要です。

### データを集計する

`yarn build:contents` は、Google Cloud Storageに保存したデータを集計し、`contents/contents.json` に書き出します。公開当時に使っていた処理で、デモページの表示には使いません。

実行する場合は、`.env.example` を `.env.local` としてコピーし、次の環境変数を設定します。

| 環境変数名            | 説明                                                         |
| --------------------- | ------------------------------------------------------------ |
| FIREBASE_PROJECT_ID   | サービスアカウントキーの `project_id`                        |
| FIREBASE_CLIENT_EMAIL | サービスアカウントキーの `client_email`                      |
| FIREBASE_PRIVATE_KEY  | サービスアカウントキーの `private_key`                      |
| BUCKET_NAME           | Cloud Storageのバケット名                                    |
| EXCLUDE_USER_IDS      | 除外したい42の複数ユーザIDをカンマ区切りにした文字列。明らかに学生ではないデータが混入する場合に使います。（例：除外したいユーザIDが `21` と `42` の場合、 `21,42` と空白文字無しで指定します） |

## 開発者向け情報

### ディレクトリ構成

```
.
├── README.md
├── README.nextjs.md
├── contents
├── docs
├── next-env.d.ts
├── next.config.js
├── package.json
├── public
├── src
│   ├── builder
│   ├── components
│   ├── constants
│   ├── pages
│   ├── repositories
│   ├── services
│   ├── styles
│   ├── types
│   └── utils
├── tsconfig.builder.json
├── tsconfig.json
└── yarn.lock
```

| ディレクトリ      | 内容物                                                       |
| ----------------- | ------------------------------------------------------------ |
| .github/workflows | GitHub Actions用のworkflowファイル                           |
| contents          | デモページのデータと、`yarn build:contents` で生成したファイル |
| docs              | README.mdで使用する画像ファイル                              |
| public            | 静的ファイル                                                 |
| src/builder       | `yarn build:contents` のコード。Google Cloud Storageから情報を取得・集計し、`contents/` に保存します |
| src/components    | コンポーネント。ページ共通のコンポーネントは `/common` に配置し、それ以外は機能ごとにディレクトリ名をつけます |
| src/constants     | 定数が定義されたファイル                                     |
| src/pages         | ルーティング用のファイル                                     |
| src/repositories  | Google Cloud Storage、ローカルのファイルを操作する関数のファイル |
| src/services      | repositoriesで取得したデータを集計する関数のファイル         |
| src/styles        | CSSファイル                                                  |
| src/types         | 型定義ファイル                                               |
