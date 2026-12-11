# 個人網站

潘柏睿 Ray Pan 的個人作品集網站，用 React + Vite 製作，部署在 GitHub Pages。

### ▶ [線上網址：raypan891108.github.io/web](https://raypan891108.github.io/web/)

## 頁面

| 路徑 | 內容 |
|---|---|
| `/` | 首頁：自我介紹（打字機動畫） |
| `/experience` | 工作經歷 |
| `/education` | 學歷 |
| `/projects` | 專案作品 |
| `/skills` | 技能 |
| `/awards` | 獲獎紀錄 |
| `/contact` | 聯絡方式 |

使用 `HashRouter`，所以網址會是 `/#/projects` 這種形式，在 GitHub Pages 上重新整理也不會 404。

## 更新網站內容

**所有文字資料都集中在 [`src/data/profile.js`](src/data/profile.js)**，改這一個檔案，全站就會跟著更新：

| 匯出名稱 | 對應內容 |
|---|---|
| `profile` | 姓名、職稱、簡介、Email、GitHub、履歷連結 |
| `experiences` | 工作經歷 |
| `educations` | 學歷 |
| `projects` | 專案 |
| `skillGroups` | 技能分類與熟練度 |
| `awards` | 獎項 |

## 本機開發

```bash
npm install
npm run dev       # 開發伺服器
npm run build     # 打包到 dist/
npm run lint      # ESLint 檢查
```

## 部署到 GitHub Pages

```bash
npm run deploy
```

會先打包，再用 `gh-pages` 把 `dist/` 推到 `gh-pages` 分支。

如果 repo 改名，記得同步修改 `vite.config.js` 裡的 `base: '/web/'`。

## 專案結構

```
src/
├── data/profile.js   # 網站內容資料
├── pages/            # 各頁面
├── components/       # 打字機動畫等元件（技能條、TSIA 架構圖目前未使用）
├── Sidebar.jsx       # 側邊導覽列
└── App.jsx           # 路由
public/snorlax.png    # 網站 favicon
```
