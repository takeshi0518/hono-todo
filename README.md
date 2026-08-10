# hono-todo

Hono + Cloudflare Workers + D1 で構築したフルスタック Todo アプリ。

- フロントエンド: https://hono-todo-87n.pages.dev
- API: https://hono-todo-api.y-takeshi0518.workers.dev

## 技術スタック

**フロントエンド**

- TypeScript / React / Vite
- Tailwind CSS
- Cloudflare Pages

**バックエンド**

- TypeScript / Hono
- Cloudflare Workers
- D1 (SQLite)
- Zod

**共通**

- npm workspaces

## 構成

```bash
hono-todo/
├── apps/
│ ├── api/ バックエンド (Hono + Workers + D1)
│ └── web/ フロントエンド (React + Vite + Pages)
```

## API

| Method | Path       | 説明           |
| ------ | ---------- | -------------- |
| GET    | /todos     | 一覧取得       |
| POST   | /todos     | 作成           |
| PUT    | /todos/:id | 完了状態の更新 |
| DELETE | /todos/:id | 削除           |

## セットアップ

```bash
git clone https://github.com/takeshi0518/hono-todo.git

cd hono-todo

# ルートで依存をまとめてインストール

npm install
```

### バックエンド (apps/api)

初回のみ、D1 データベースの作成が必要。

```bash
cd apps/api

# D1 データベースを作成

# 出力された database_id を wrangler.jsonc に記入

npx wrangler d1 create hono-todo-db

# ローカル D1 にスキーマを適用

npx wrangler d1 execute hono-todo-db --local --file=./schema.sql

# 開発サーバー起動 (http://localhost:8787)

npm run dev
```

### フロントエンド (apps/web)

```bash
# 環境変数を設定

cd apps/web

echo "VITE_API_URL=http://localhost:8787" > .env.local

# 開発サーバー起動 (http://localhost:5173)

npm run dev
```

## デプロイ

### バックエンド

```bash
cd apps/api

# リモート D1 にスキーマを適用 (初回のみ)

npx wrangler d1 execute hono-todo-db --remote --file=./schema.sql

npm run deploy
```

### フロントエンド

```bash
cd apps/api

# リモート D1 にスキーマを適用 (初回のみ)

npx wrangler d1 execute hono-todo-db --remote --file=./schema.sql

npm run deploy
```

デプロイ後、API 側の `wrangler.jsonc` の `CORS_ORIGIN` にフロントの本番 URL を設定して再デプロイする。
