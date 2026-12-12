# Whatever I made

只要畫個圈都可以當我的狗屎上傳。隨手想到的，只是不想太複雜，也防止自己完美主義、動不到筆。

**網站入口：<https://monkeyzero-log.github.io/whatever-i-made/>**

- 每週至少一幅，畫了什麼都好
- 留下進步的過程
- 借用井字、棋盤這類簡單又有趣的概念排版，不花俏但要好看

日常上傳交給 Grok 的機器人：Github君 負責畫、設定、研究、課程和英文，卡路里君 負責每一餐、體重、血壓和運動。共通規則在 [BOT.md](BOT.md)，各自的說明在 [bots/draw.md](bots/draw.md) 和 [bots/eat.md](bots/eat.md)。

自己用電腦上傳時：

```powershell
git add .
git commit -m "增加了"
git pull --no-rebase --no-edit
git push
```

## 上傳一幅畫

1. 圖片放進 `images/`（建議先縮到約 1600px 寬）
2. 在 `works.js` 的 `[ ]` 裡加一行：

   ```js
   { date: "2026-12-09", img: "2026-12-09.webp", title: "紅綠燈前", note: "畫手", tags: ["讀心者 A"] },
   ```

3. 雙擊 `index.html` 看一下，再 commit、push

- 畫會出現在「草圖」，新的在前面；順序不用管，頁面按日期排。日期要寫成 `2026-12-09` 這種格式
- `title` 是短題目，放在格子下面和大圖上；`note` 是點開大圖時看到的文字；`tags` 是這張圖的設定名字（世界觀、人物、配對），可以寫好幾個。三個都可以不寫，之後再補
- `tags` 的名字要跟 `lore.js` 的 `name` 一字不差
- **成品**（從草圖挑一張全力畫完的）：多寫 `final: true`，會掛在「展廳」，不算進草圖；`from` 寫它是從哪張草圖畫成的（那張草圖的 `img` 檔名），`note` 是說明牌的文字。例如 `{ date: "2026-12-20", img: "2026-12-20.webp", title: "他救了他", note: "說明牌的文字", tags: ["A × 下屬"], final: true, from: "2026-12-17.webp" },`

## 加一個設定（世界觀、人物、配對）

在 `lore.js` 的 `[ ]` 裡加：

```js
{ type: "世界觀", name: "讀心者的城市", line: "一句簡介", text: `可以很長的設定，
可以換行` },
{ type: "人物", name: "讀心者 A", world: "讀心者的城市", line: "一句簡介" },
{ type: "配對", name: "A × 下屬", members: ["讀心者 A", "下屬"], line: "一句簡介" },
```

- `type` 只能是 `世界觀`、`人物`、`配對`
- `world`（人物屬於哪個世界觀）、`members`（配對的兩個人物名字）、`text`（設定全文）可以不寫
- 設定會畫在「設定地圖」上：大圈是世界觀、棋子是人物、紅線是配對；點一下列出相關的草圖
- 改名字的話，`works.js` 裡用到這個名字的 `tags` 也要一起改

## 上傳一份研究

在 `studies.js` 的 `[ ]` 裡加：

```js
{
  title: "手的結構",
  steps: [
    { ref: "書名 p.24", link: "https://..." },
    { img: "hand-1.webp", date: "2026-12-10", note: "草稿" },
  ],
  final: { img: "hand-final.webp", date: "2026-12-20" },
},
```

- `ref` 是資料，`img` 是自己畫的；`link`、`note` 和 `steps` 裡的 `date` 可以不寫
- `final` 是成品，一定要有 `date`；還沒畫完就整行不寫
- 研究的草稿和成品只出現在研究，不會進草圖
- `idea` 是想畫的描述，可以不寫（看下面「想畫」）
- 書頁、課程截圖不要直接放，寫書名和頁碼就好（網站是公開的）

## 先放一個想畫的

還沒畫得出來也可以先放，同樣寫在 `studies.js`：

```js
{
  title: "雨中的車站",
  idea: "一個人在末班車前收傘，想畫出地面的反光。",
  steps: [],
},
```

之後在 `steps` 加草圖、練習、資料，畫完再加 `final`，會自動由「想畫」移到「研究」。

## 記一課課程

在 `courses.js` 找到那個課程，在它的 `lessons: [ ]` 裡按順序加：

```js
{
  idea: `這課我的理解是……`,
  steps: [
    { img: "透視-1-1.webp", note: "練習" },
  ],
  final: { img: "透視-1.webp", date: "2026-12-07" },
},
```

- 周圍是練習，中間 `final` 是這課結合後的自己的圖；還沒畫就先不寫
- 課程的練習、每課中間的圖和結業的圖只出現在課程，不會進草圖
- `idea` 是自己的見解，滑過中間彈出
- 課程整體結業的圖寫在課程的 `final`（和 `lessons` 同一層）
- 只放自己畫的和自己的見解，不放課程本身的資料
- 新課程（例如明年的色彩）照樣加一組 `{ title, total, lessons }`

## 記一次英文

在 `english.js` 的 `[ ]` 裡加：

```js
{
  date: "2026-12-03",
  pron: "Unit 1",
  vocab: "Unit 1",
  say: `I have a cat.
My cat is black.`,
  audio: "2026-12-03.m4a",
},
```

- `pron` 發音、`vocab` 生字、`grammar` 文法（第 4 週後才寫）、`say` 今天說的句子；沒做的不寫
- 錄音放進 `audio/`，m4a 或 mp3 都可以；只放自己說的那段，不要放書本附帶的音檔
- 網站是公開的，錄音誰都聽得到

## 檔案

| 檔案 | 用途 |
|---|---|
| `index.html` | 頁面、樣式和程式，全部在這一個檔案 |
| `works.js` | 草圖記錄（題目、文字、標籤） |
| `lore.js` | 設定：世界觀、人物、配對 |
| `studies.js` | 研究記錄 |
| `courses.js` | 課程記錄 |
| `english.js` | 英文記錄 |
| `meals.js` | 飲食記錄和目標 |
| `weight.js` | 體重記錄 |
| `bp.js` | 血壓記錄（早晚各一筆） |
| `exercise.js` | 運動記錄 |
| `review.js` | 飲食覆盤 |
| `audio/` | 錄音 |
| `images/` | 圖片 |

想改的話，在 `index.html` 裡找：

| 想改什麼 | 找什麼 |
|---|---|
| 顏色 | 最上面的 `:root`（`--accent` 是強調色） |
| ○✕ 的形狀 | `function mark` |
| 標題下的「共 N 幅」 | `function showStatus` |
| 上列（草圖、設定地圖、搜尋格） | `function renderTabs` |
| 左上的繪畫目錄 | `function renderCorner` |
| 標題下的小井字 | `function renderLogo` |
| 草圖 | `function sketchBoard`、`function openSketch` |
| 設定地圖 | `function drawMap`、`function fillPanel` |
| 設定頁 | `function renderLore` |
| 搜尋 | `function fillFound` |
| 研究區 | `function stepsBoard`、`function renderStudies` |
