# 開発用イメージ（VitePress）
FROM node:26-slim

# lastUpdated 機能が git を使う
RUN apt-get update \
 && apt-get install -y --no-install-recommends git ca-certificates \
 && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# named volume が node ユーザー（UID 1000）の所有で作られるように、先にディレクトリを作っておく
RUN mkdir -p /app/node_modules && chown -R node:node /app

USER node
