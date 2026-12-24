---
title: 私について
comment: false
---

# 私について

**ywpc** と申します。ハンドルネーム「百分百原味胖次（100% 元味パンツ）」のうち、**原味胖次** のピンインの頭文字を並べると ywpc になります。

『セヴンデイズ あなたとすごす七日間』の Steam 版向けに、2021 年に中国語化パッチのテスト移植版を、2025 年に完全版を公開しました。[翻訳や画像編集、移植](#ギャルゲーコミュニティ経験)に携わるほか、[vn_patch](#vn-patch) で中国語化パッチを保存・公開しています。

普段は Linux、Android、コンテナ、ネットワーク、オープンソースプロジェクト、AI エージェントをいじったり、自宅の NAS やギャルゲーの漢化（中国語翻訳）に使うツールを作ったりしています。

## GitHub プロジェクト

開発やメンテナンスに携わったプロジェクトをいくつか紹介します。ほかのプロジェクトは[作品一覧](/ja/gallery/)や [GitHub プロフィール](https://github.com/100pangci)からご覧ください。

### 過去のピン留めプロジェクト {#プロフィールのピン留め}

* [PaperVaultQR](https://github.com/100pangci/PaperVaultQR)　データを印刷可能な QR コードに分割し、紙のオフラインバックアップを作成・スキャン画像から復元します。
* [mpvKt](https://github.com/100pangci/mpvKt)　関連ライブラリの [mpv-android](https://github.com/100pangci/mpv-android) を基盤に Jetpack Compose で構築した、継続メンテナンス中の Android プレイヤーのフォークです。
* [Noxfold-Sync](https://github.com/100pangci/Noxfold-Sync)　Syncthing-Fork から派生した Android ファイル同期アプリです。UI とサービス層を大幅に再構築しています。root 権限なしで端末間のフォルダを直接同期できます。
* [「提問の智慧」Galgame 版](https://github.com/GalGame-Work/How-To-Ask-Questions-The-Smart-Way-Galgame)　Galgame コミュニティ向けに編集した、技術的な質問のガイドです。
* [vn_patch](https://github.com/GalGame-Work/vn_patch)　ビジュアルノベル中国語パッチの旧作アーカイブです。
* [Binary-Patcher-Rs](https://github.com/100pangci/Binary-Patcher-Rs)　Rust 製のクロスプラットフォーム・バイナリパッチツール。ファイル／ディレクトリのパッチ、検証、ロールバックに対応します。

### その他の主なプロジェクト

* [Chromorph](https://github.com/100pangci/Chromorph)　Android 版の公式 Chrome に拡張機能を組み込む研究用プロトタイプ。実機で Stylus と Dark Reader の動作を確認しました。
* [TeleVault](https://github.com/100pangci/TeleVault)　保存先のドライブが未接続でも、Telegram のファイルを NAS に一時保存。マウント後にまとめて承認し、コピーを検証してから一時ファイルを削除します。
* [XFS-for-Windows](https://github.com/100pangci/XFS-for-Windows)　Windows ネイティブの XFS v5 ツールキットです。フォーマットと読み取りに加え、実験的なトランザクション書き込みと内部ジャーナルの復旧に対応します（C++20、WinFsp）。
* [Syncthing-for-magisk](https://github.com/100pangci/Syncthing-for-magisk)　メンテナンスを再開した Magisk モジュールです。Syncthing を Android のバックグラウンドシステムサービスとして実行し、起動時の自動開始、複数 ABI、最新安定版への追従に対応します。
* [EfuSeek](https://github.com/100pangci/EfuSeek)　Everything の `.efu` ファイル一覧を、ディスクや NAS を走査せずに検索する Linux ネイティブアプリです。（アーカイブ済み）
* [VNventory](https://github.com/100pangci/VNventory)　Galgame / Visual Novel の実物コレクションについて、版・所持数・購入費用を管理する Android アプリです。
* [VNDB-GUI-Rs](https://github.com/100pangci/VNDB-GUI-Rs)　VNDB を検索して、ビジュアルノベルのファイル名を整形・生成するデスクトップツールです。
* [DateNote-Weii](https://github.com/100pangci/DateNote-Weii)　自然言語での予定入力、カレンダー表示、期限通知に対応する Android スケジュールアプリです。
* [Fedora-NAS-Config](https://github.com/100pangci/Fedora-NAS-Config)　Fedora Server NAS の設定スナップショットと運用自動化スクリプトです。
* [Translater-Helper](https://github.com/100pangci/Translater-Helper)　LLM API を利用したデスクトップ翻訳・語彙・文法解析ツールです。
* [open-webui-pure](https://github.com/100pangci/open-webui-pure)　SQLite を標準ストレージとする、軽量セルフホスト向け Open WebUI フォークです。
* [Usage-Widget](https://github.com/100pangci/Usage-Widget)　プラグイン対応のデスクトップウィジェット。AI の利用量やシステム状態を確認できます。（アーカイブ済み）

### メンテナンス終了 / アーカイブ

* [Batch-Unpack](https://github.com/100pangci/Batch-Unpack)
* [Binary-Patcher](https://github.com/100pangci/Binary-Patcher)
* [VNDB-GUI](https://github.com/100pangci/VNDB-GUI)
* GitHub-Stars-Release-Watcher
* [Terminal-Raytracer](https://github.com/100pangci/Terminal-Raytracer)

### その他の公開リポジトリ

<ProjectLinks />

---

## Linux / NAS

デスクトップのメイン環境は **Fedora KDE**、NAS は **Fedora Server** を使用しています。

NAS は Windows Server から移行したもので、現在は主に systemd + Podman でサービスを管理し、自作の [Fedora-NAS-Config](https://github.com/100pangci/fedora-nas-config) をメンテナンスしています。

---

## ギャルゲーコミュニティ経験

### 十二魔器

現在までに **G吧十二魔器の 4 / 12** に参加しています：

* 『ダストマニア・グロテスク　～解体挿入新書～』——導入、画像編集
* 『触祭の都』——プログラム、初翻、美術、監修
* 『3M -Marionettes manipulate the marionette-』——翻訳、美術、テスト
* 『EXTRAVAGANZA ～蟲愛でる少女～』——美術、校正、テスト

現在も『真愛の百合は赤く染まる』を含む漢化プロジェクトに参加しています。

### 個人

* `2020-07-09` ~ `2021-08-13` [夏空のペルセウス ONS 移植中国語版](https://tieba.baidu.com/p/7492317445)
* `2021-02-22` [セヴンデイズ あなたとすごす七日間 Steam 版テスト移植中国語パッチ](https://tieba.baidu.com/p/7236847143)
* `2022-02-08` [Angel Beats! -1st beat- 攻略中国語版（誠野の小屋）](https://ab-eight.vercel.app/)
* `2023-01-03` [Kanon Android 版画像編集](https://github.com/GalGame-Work/Kanon-PSD)
* `2023-07-30` [ガマンができない童貞兄キと、スナオになれない反抗妹（童貞兄妹） 画像編集](https://github.com/GalGame-Work/Doutei-Aniki-PSD)
* `2024-03-24` [ヘンタイ・プリズン OP 中国語字幕](https://www.bilibili.com/video/BV17F4m1F7ed)
* `2025-01-21` [How-To-Ask-Questions-The-Smart-Way-Galgame](https://github.com/GalGame-Work/How-To-Ask-Questions-The-Smart-Way-Galgame)
* `2025-02-05` [セヴンデイズ あなたとすごす七日間 Steam 完全版移植中国語パッチ](https://tieba.baidu.com/p/9470219388)

### 翻訳グループ

#### 青桔漢化組

* `2021-08-09` [ダストマニア・グロテスク　～解体挿入新書～](https://vndb.org/r82043)
  *導入、画像編集*

* `2021-12-18` [僕は天使じゃないよ](https://vndb.org/r82042)
  *導入、潤色、テスト*

#### 月見狐漢化組

* `2022-06-05` [触祭の都](https://vndb.org/r92052)
  *プログラム、初翻、美術、監修*

* `2023-07-19` [ラムネ](https://vndb.org/r94777)
  *初翻、校正潤色、美術、字幕、画像編集*

* `2024-08-17` [3M -Marionettes manipulate the marionette-](https://vndb.org/r114707)
  *翻訳、美術、テスト*

* `2026-01-28` [LOST:SMILE memories + promises](https://vndb.org/r93409)
  *統括協力、翻訳、初校、美術、特殊効果字幕*

#### 萌AI同好会

* `2023-11-30` [景の海のアペイリア](https://vndb.org/r57360)
  *画像編集*

* `2025-02-01` [景の海のアペイリア ～カサブランカの騎士～](https://vndb.org/r131733)
  *画像編集*

#### 伊甸学院

* `2024-02-09` [月照～ツキノテラス～](https://vndb.org/r117211)
  *画像編集、テスト*

#### 甜心漢化組

* `2025-01-28` [死に逝く騎士、異世界に響く断末魔](https://vndb.org/r123038)
  *初翻、校正、美術*

* `2026-02-16` [EXTRAVAGANZA ～蟲愛でる少女～](https://vndb.org/r97805)
  *美術、校正、テスト*

> 注：一部の初期プロジェクトの日付は現在では正確に確認できません。日付が 1 つだけの場合は公開日です。

---

## vn_patch

[vn_patch](https://t.me/vn_patch) は、私が長期的に運営しているビジュアルノベルの中国語翻訳パッチ公開・アーカイブチャンネルです。

関連ツールには Binary-Patcher-Rs、VNDB-GUI-Rs、Batch-Unpack などがあります。

---

## お問い合わせ

* **GitHub**：[100pangci](https://github.com/100pangci)
* **Email**：[ywpc05@gmail.com](mailto:ywpc05@gmail.com)
* **Telegram**：[@ywpc05](https://t.me/ywpc05)

## このサイトについて

このブログは [VitePress](https://vitepress.dev/) で構築され、GitHub Pages でホストされています。
