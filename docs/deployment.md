# 部署 / Deployment

`npm run build` 生成純靜態站點 `dist/`，可以放到任何靜態託管（Nginx、Cloudflare Pages、Vercel、GitHub Pages）。

## 子路徑

```bash
ATLAS_BASE=/words/ npm run build
```

## 遠程 CDN 媒體分離（`VITE_ATLAS_BASE_URL`）

插畫與音訊合計約數百 MB。如果想把應用本身與大型媒體檔案解耦（例如將 `public/atlas/` 上傳到 Cloudflare R2、OSS、S3 或獨立 CDN 域名），可在建置時配置 `VITE_ATLAS_BASE_URL`（或在自訂部署分支/反向代理中將 `/atlas/` 指向物件儲存）：

```bash
VITE_ATLAS_BASE_URL=https://cdn.example.com/atlas npm run build
```

> 說明：如使用遠程 CDN，請為 CDN 域名配置 `Access-Control-Allow-Origin` 回應標頭，並允許 `GET` / `HEAD` 及音訊分段請求 `Range`。

## Nginx 示例

使用扁平的 `location =` 精確匹配規則，避免 `alias` 與嵌套 `location` 的路徑陷阱：對入口檔案（`index.html`、`sw.js`、`index.json`）禁用強快取以便及時更新，對帶內容雜湊的 `/assets/` 開啟長期不可變快取。

```nginx
server {
    listen 80;
    server_name example.com;
    root /var/www/word-atlas;

    # 入口 HTML、Service Worker 與詞庫索引：每次驗證更新
    location = /words/index.html {
        alias /var/www/word-atlas/index.html;
        add_header Cache-Control "no-cache";
    }

    location = /words/sw.js {
        alias /var/www/word-atlas/sw.js;
        add_header Cache-Control "no-cache";
    }

    location = /words/atlas/index.json {
        alias /var/www/word-atlas/atlas/index.json;
        add_header Cache-Control "no-cache";
    }

    # Vite 建置產物（帶 content hash）：長期不可變快取
    location ^~ /words/assets/ {
        alias /var/www/word-atlas/assets/;
        expires 1y;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    # 其餘靜態資源與 SPA 回退
    location ^~ /words/ {
        alias /var/www/word-atlas/;
        try_files $uri $uri/ /words/index.html;
        expires 7d;
    }
}
```

## GitHub Pages

儲存庫帶有 `.github/workflows/pages.yml`。在儲存庫 **Settings → Pages** 中將 Source 設為 **GitHub Actions**，然後到 **Actions → Deploy to GitHub Pages** 手動觸發運行即可。工作流會自動根據儲存庫 Pages 路徑設定建置字首併發布 `dist/`。

## 本機開發排障與網路安全

### 連接埠 `5188` 被佔用

`vite.config.ts` 預設配置了 `port: 5188` 且啟用了 `strictPort: true`。如果連接埠已被其他行程佔用，開發伺服器會直接報錯退出：

```bash
# 檢視佔用 5188 連接埠的行程（macOS / Linux）
lsof -i :5188

# 或臨時指定其他連接埠啟動
npx vite --port 5189
```

### IPv6 與監聽地址安全提醒

- 如在純 IPv6 或雙堆疊網路中需要區域網路設備訪問，可顯式使用雙堆疊監聽：
  ```bash
  npx vite --host ::
  ```
- **安全提示**：`vite.config.ts` 包含僅在本機開發/預覽生效的 `.local/` 私有素材中間件。當你的工作目錄存在 `.local/` 私有素材時，**不要預設監聽 `0.0.0.0` 或 `::`**，以免向不信任的區域網路暴露本地檔案；請改用僅本機迴環地址啟動：
  ```bash
  npx vite --host 127.0.0.1
  ```

## 體積

插畫與音訊合計約數百 MB。建議在 CDN 後部署，或按需只發布 `thumb/` 和部分音訊。
