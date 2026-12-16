# 研究成果発表会 特設サイト（試作）

## ファイル構成
```
site/                    ← GitHub リポジトリ shintoku-dx-highschool
├─ README.md             この説明（公開されない）
├─ wrangler.jsonc        Cloudflare Workers 用の設定（公開されない）
└─ public/               ★ここだけがWebに公開される
   ├─ index.html          ページ本体
   ├─ 404.html            存在しないページを開いたとき
   ├─ css/style.css       デザイン
   ├─ js/main.js          カード・絞り込み・詳細表示・当日モード
   ├─ data/projects.js    ★作品データ・アンケートURL（ここを直せば全体に反映）
   └─ img/
      ├─ icons/           8作品のアイコン（8グループ発表.png から切り出し）
      ├─ emblem.png       校章
      ├─ chara-shintokun.webp  キャラクター（兄）※元画像の白背景を透過・余白カット
      ├─ chara-kiki.webp       キャラクター（妹）※余白カット
      └─ ogp.png          共有用画像（OGP）1200×630。元データは ogp-src/ogp.html
```
以下の表のパスは、すべて `public/` の中のものです。

## よく行う修正
| やりたいこと | 修正する場所 |
|---|---|
| 発表順・時刻を変える | `data/projects.js` の `no` `time` `half` |
| アンケートを有効にする | `data/projects.js` の `surveyUrl` にGoogleフォームのURL |
| 発表資料PDFを公開する | `img/` などにPDFを置き、各作品の `slides` にパスを書く |
| 作品の文章を直す | `data/projects.js` の各作品の項目 |

## 更新したのに表示が変わらないとき
`index.html` の `style.css?v=…` `main.js?v=…` `projects.js?v=…` の数字を新しくします（例：日付＋a,b,c）。
ブラウザが古いファイルを使い続けるのを防ぎます。

## 当日モードの確認方法
URLの末尾に `?now=日時` を付けると、その時刻として表示されます。
- 発表中：`index.html?now=2027-01-21T13:25`
- 休憩中：`index.html?now=2027-01-21T13:55`
- 閉会（アンケート有効）：`index.html?now=2027-01-21T14:45`

## 作品ごとのURL（QRコード用）
`https://shintoku-dx-highschool.pages.dev/#project-01` 〜 `#project-08`

## 公開
公開URL：https://shintoku-dx-highschool.pages.dev （Cloudflare Pages）
GitHub の `main` ブランチにプッシュすると、Cloudflare Pages が自動で公開し直します（ビルド不要）。
Cloudflare Pages の設定は「ビルドコマンド：空欄」「ビルド出力ディレクトリ：`public`」です。
`public/index.html` をダブルクリックしても表示できます（Googleフォントのみネット接続が必要）。

## 共有用画像（OGP）を作り直すとき
1. `ogp-src/ogp.html` の文字などを直す（公開はされないファイル）。
2. PowerShell で `site` フォルダに移動し、次を実行する（Chrome で 1200×630 の画像を書き出す）。
   ```
   & "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --allow-file-access-from-files --virtual-time-budget=3000 --screenshot="$PWD\public\img\ogp.png" "file:///$($PWD -replace '\\','/')/ogp-src/ogp.html"
   ```
3. `public/index.html` の `og:image` と `twitter:image` の `?v=` を新しくする（LINE などが古い画像を使い続けるのを防ぐ）。
