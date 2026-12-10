# Next.js 通用開發規範

## 開發原則

- 新網站預設使用 Next.js App Router、TypeScript、Tailwind CSS 和 `lucide-react`。
- 沿用專案既有的套件管理器、路由、全域樣式入口與共用元件。以下以 `src/` 結構為例，既有專案若把 `app/` 放在根目錄，依其既有結構放置元件。
- 開始實作前，確認要改的路由、頁面區塊、可沿用的共用元件，以及桌機和手機版需求。

## 路由與區塊

- `src/app/` 負責路由。各路由的 `page.tsx` 負責組合該頁區塊，依頁面閱讀順序排列。
- 在 `src/containers/` 下按頁面建立 PascalCase 資料夾。首頁用 `Homepage/`，關於我們可用 `AboutPage/`。
- 一個有明確用途的區塊對應一個元件檔，例如 `src/containers/Homepage/HeroSection.tsx`、`ServicesSection.tsx` 和 `FaqSection.tsx`。區塊專用的子元件留在該頁資料夾。
- 跨頁共用的元件放在 `src/components/`，例如 Header、Footer 和 Button。整站共用的外框放在對應的 `layout.tsx`。
- 預設使用 Server Components。需要 state、事件或瀏覽器 API 時，在最小必要的互動元件加上 `'use client'`。

## Tailwind CSS

- 在 JSX 的 `className` 使用 Tailwind utility classes 處理版面、間距、字體、色彩和互動狀態。一般區塊優先用 utilities 完成。
- 採 mobile-first。先寫手機版的預設樣式，再按需求用 `sm:`、`md:`、`lg:` 調整。例如 `grid gap-6 md:grid-cols-2`。
- 優先沿用既有的色彩、字體和間距規則。跨頁重複使用的設計值加到專案現有的 Tailwind 主題設定。全域 CSS 用於主題、基礎樣式及 utility 難以表達的樣式。
- 條件樣式使用完整的 class 字串，例如在 `'text-red-600'` 和 `'text-green-600'` 之間選擇，讓 Tailwind 能掃描到兩組 class。
- 圖示使用 `lucide-react`。純裝飾圖示加上 `aria-hidden`，只有圖示的按鈕要有可讀名稱。

## 完成前檢查

- 檢查改動頁面的手機與桌機版面，以及互動元件的鍵盤操作和焦點狀態。
- 依 `package.json` 執行專案已有的 lint、型別檢查與 build 指令，回報尚未完成的檢查。
