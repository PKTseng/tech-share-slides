# 證據頁實作計畫

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在簡報第 09 頁（部署）和第 10 頁（總結）之間，加三頁「實際運行紀錄」證據頁和講稿。

**Architecture:** 在 `index.tsx` 新增一個 `EvidencePage` 共用元件，三頁都用它。截圖還沒到之前，先用 `@open-slide/core` 的 `<ImagePlaceholder>` 佔位，截圖到了再換成 `<img>`。講稿寫在 `notes` 陣列，跟頁面陣列的索引對齊。

**Tech Stack:** open-slide（React 19、1920×1080 畫布），沒有測試框架；驗證方式是 `npm run build`，再用本機 dev server 預覽。

**Spec:** `docs/superpowers/specs/2026-12-17-evidence-pages-design.md`

## Global Constraints

- 只改 `slides/iips-ai-security-pyramid/index.tsx`，截圖放 `slides/iips-ai-security-pyramid/assets/`；不改 `package.json`、`open-slide.config.ts`、其他簡報；不加套件。
- 不新增其他 `.tsx`／`.ts`／`.md` 檔，元件都寫在 `index.tsx`。
- 沿用現有元件：`Header`、`FlowTracker`、`Point`、`Source`、`Footer`、`fill`、`PAD`。
- 實作前先讀 `.claude/skills/slide-authoring/SKILL.md` 和 `references/assets.md`。
- 不使用 `螢幕擷取畫面 2026-12-17 171442.png`。
- STAGE 的講法：release 由測試擋，AI 不擋；擋 AI 重大問題的設定（`block-confirmed-critical`）已預留，等量過誤判率再打開。
- 所有畫面文字和講稿都用繁體中文、白話。
- commit 訊息用繁體中文，不加 Co-Authored-By。

## Review Focus

1. **頁數改變後講稿錯位**：`notes` 少插或插錯位置，總結頁就會顯示證據頁的講稿。→ Task 2 驗證 `notes.length === 13`，並逐頁對照標題。
2. **截圖比例跟佔位框不同**：Azure DevOps 截圖通常比較寬或比較長，直接放進去會變形或超出畫面。→ Task 3 用 `objectFit: 'contain'` 放在固定框裡，預覽時檢查不能超出 Source 那一行（top 945）。
3. **截圖含機密**：截圖可能看得到 token、內部網址或同事姓名。→ Task 3 放進去之前，逐張檢查畫面內容，有疑慮就請使用者裁掉。
4. **封面議程沒更新**：多了一段，封面「今天會講」和第 01 頁講稿也要跟著改。→ Task 1、Task 2 都包含。
5. **使用者尚未 commit 的修改被一起 commit**：`index.tsx` 目前有使用者還沒 commit 的大量修改。→ 開工前先請使用者處理（見 Task 1 Step 1）。

---

### Task 1：EvidencePage 元件、三頁頁面、封面議程

**Files:**
- Modify: `slides/iips-ai-security-pyramid/index.tsx`

**Interfaces:**
- Produces：`EvidenceDev`、`EvidenceTest`、`EvidenceDeploy` 三個 `Page`，依序插在 default export 陣列的 `Deploy` 和 `Takeaways` 之間（第 10～12 頁，總結變成第 13 頁）。
- Produces：
  ```ts
  type Evidence = { build: string; date: string; commit: string };
  const EvidencePage = (props: {
    n: 1 | 2 | 3;
    phase: '開發' | '測試' | '部署';
    stage: Stage;
    title: string;
    shot: ReactNode;          // <ImagePlaceholder> 或 <img>
    points: { lead: string; text: ReactNode }[];
    source: Evidence;
  }) => JSX.Element
  ```

- [ ] **Step 1：確認工作區乾淨**
  執行 `git status --short`。如果 `index.tsx` 還有使用者沒 commit 的修改，就停下來問使用者，要由使用者自己 commit，還是由我用他指定的訊息 commit。處理完才繼續。

- [ ] **Step 2：在 `Deploy` 頁之後、總結區塊之前，新增 `EvidencePage`**
  版面規格：
  - `FlowTracker active={stage} note="實際運行紀錄"`。
  - `Header eyebrow={\`實際運行紀錄 ${n}/3 · ${phase}\`} title={title}`。
  - 截圖框：left `PAD`、top 270、寬 1140、高 640，底色 `panel`、圓角 `var(--osd-radius)`。
  - 右欄：left 1310、top 270、寬 490，用 `Point size={28}`，間距 28。
  - 出處：用 `Source`，內容為 `出處：Azure DevOps · service-iips-frontend · 建置 {build} · {date} · commit {commit}`。
  - `Footer`。

- [ ] **Step 3：新增三頁，截圖先用 `<ImagePlaceholder width={1140} height={640} hint=… />`，出處三個欄位先填「待補」**

  | 頁 | stage | title | hint | points（lead：text） |
  |---|---|---|---|---|
  | `EvidenceDev` n=1 開發 | `review` | develop 每次 push，AI 都會審查，並標出每個問題有多少把握 | develop 執行的 AI 審查報告：有抓到問題，看得到已確認／待確認 | 分級：每個問題標「已確認／待確認／建議」｜只提醒：develop 不擋部署，人確認後再處理｜範圍：只審查上次成功建置到這次的修改 |
  | `EvidenceTest` n=2 測試 | `review` | release 先跑四組測試，沒過就擋下 STAGE，AI 幫忙找原因 | release 執行：測試結果和 AI 診斷 | 由測試決定：四組測試有一組沒過，就擋下 STAGE 部署｜分開寫：「測試證實的事實」和「AI 推測的原因」分開列｜追蹤：develop 找到的問題，到 release 還沒處理會警告 |
  | `EvidenceDeploy` n=3 部署 | `deploy` | 部署完自動驗證，結果和 AI 結論寫成同一份報告 | post-deploy 報告：驗證成功的那一次 | 自動驗證：部署後檢查首頁和主程式能不能載入｜同一份報告：部署結果和 AI 審查結論放在一起｜可回查：每份報告都附建置編號和 commit |

- [ ] **Step 4：更新封面議程**
  `Cover` 的 `Agenda` 改成五項：01 為什麼需要 AI 審查／02 五層防線：AI 審查放在哪／03 照流程走一遍：本機開發 → AI 審查 → 部署／04 實際運行紀錄／05 總結。

- [ ] **Step 5：建置**
  執行：`npm run build`（在 `tech-share-slides/` 底下）
  預期：沒有錯誤，結束代碼為 0。

- [ ] **Step 6：預覽檢查**
  用 dev server 開這份簡報，逐一看第 01、10、11、12、13 頁。確認頁碼顯示 `/ 13`、文字沒有超出畫面或互相重疊、右欄最後一行在 top 945 以上，並截圖存證。

- [ ] **Step 7：Commit**
  ```bash
  git add -- slides/iips-ai-security-pyramid/index.tsx
  git commit -m "新增三頁實際運行紀錄證據頁" -- slides/iips-ai-security-pyramid/index.tsx
  ```

### Task 2：講稿

**Files:**
- Modify: `slides/iips-ai-security-pyramid/index.tsx`（`notes` 陣列）

**Interfaces:**
- Consumes：Task 1 的頁面順序（證據頁在索引 9、10、11）。

- [ ] **Step 1：在「09 部署」和「10 總結」的講稿之間插入三段**
  註解標題依序是 `// 10 實際運行紀錄：開發`、`// 11 實際運行紀錄：測試`、`// 12 實際運行紀錄：部署`；原本的 `// 10 總結` 改成 `// 13 總結`。
  寫法跟現有講稿一樣：口語、【 】寫動作提示。每段都要：
  - 開頭說明「這是 {date} 實際跑的紀錄，建置編號 {build}」，日期和編號先寫「（待補）」。
  - 依照右欄三點的順序，指著截圖一點一點講。
  - 第 12 頁結尾接到總結：前面講的設計，這三頁就是它真的在跑的紀錄。
  第 11 頁要講清楚：擋 STAGE 的是測試，不是 AI。

- [ ] **Step 2：修改第 01 頁講稿的議程**
  改成五部分，第四部分是「看幾份實際跑出來的紀錄」。

- [ ] **Step 3：在第 06 頁講稿的「第二件，git commit」段落最後，加一段可選的現場示範**
  開頭寫【可選現場示範，約 30 秒】：在本機寫一行假的金鑰，執行 git commit，讓大家看到 secretlint 把它擋下來，再把那行刪掉。

- [ ] **Step 4：檢查講稿數量**
  執行 `npm run build`，預期沒有錯誤。在 dev server 的簡報者模式逐頁確認：第 10～12 頁的講稿對應證據頁，第 13 頁是總結的講稿。

- [ ] **Step 5：Commit**
  ```bash
  git commit -m "補上證據頁講稿與可選的現場示範" -- slides/iips-ai-security-pyramid/index.tsx
  ```

### Task 3：換上真實截圖（要等使用者提供截圖）

**Files:**
- Create: `slides/iips-ai-security-pyramid/assets/evidence-dev.png`、`evidence-test.png`、`evidence-deploy.png`（使用者提供）
- Modify: `slides/iips-ai-security-pyramid/index.tsx`

**Interfaces:**
- Consumes：Task 1 的 `EvidencePage` 的 `shot` 和 `source`；Task 2 講稿裡的「（待補）」。

- [ ] **Step 1：逐張看截圖**
  確認三件事：畫面是對的那一段（開發／測試／部署）；開發那張看得到 AI 抓到的問題和分級；沒有 token、密碼或其他不該公開的內容。有問題就停下來告訴使用者。從截圖讀出建置編號、日期、commit（前 7 碼）。

- [ ] **Step 2：把 `ImagePlaceholder` 換成 `<img>`**
  import 截圖，`style={{ width: '100%', height: '100%', objectFit: 'contain' }}`。

- [ ] **Step 3：填入出處和講稿裡的「（待補）」**

- [ ] **Step 4：建置並預覽**
  `npm run build` 沒有錯誤；預覽第 10～12 頁，截圖上的字要看得清楚，也沒有超出截圖框。如果字太小，把右欄寬度改成 420、截圖框寬度改成 1210，再看一次。

- [ ] **Step 5：Commit**
  ```bash
  git add -- slides/iips-ai-security-pyramid/assets/evidence-*.png slides/iips-ai-security-pyramid/index.tsx
  git commit -m "證據頁換上真實 Pipeline 截圖" -- slides/iips-ai-security-pyramid/assets/evidence-dev.png slides/iips-ai-security-pyramid/assets/evidence-test.png slides/iips-ai-security-pyramid/assets/evidence-deploy.png slides/iips-ai-security-pyramid/index.tsx
  ```
