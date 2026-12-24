import type { Locale } from '../i18n'

export interface Project {
  name: string
  repo: string
  category: 'systems' | 'nas' | 'android' | 'vn' | 'tools' | 'web' | 'games'
  stack: string[]
  upstream?: string
  archived?: boolean
  // 关于页已单独写过的项目不再重复列入附录。
  inBiography?: boolean
  screenshot?: {
    file: string
    portrait?: boolean
    caption: Record<Locale, string>
  }
  description: Record<Locale, string>
}

export const projects: Project[] = [
  {
    name: 'Chromorph',
    screenshot: {
      file: 'chromorph.png',
      portrait: true,
      caption: {
        zh: 'Android 版 Chrome 的扩展菜单',
        en: 'Extensions menu in Chrome for Android',
        ja: 'Android 版 Chrome の拡張機能メニュー',
      },
    },
    repo: '100pangci/Chromorph',
    inBiography: true,
    category: 'systems',
    stack: ['Chromium', 'LSPosed', 'JNI'],
    description: {
      zh: '让官方 Android 版 Chrome 运行扩展的研究原型。真机已验证 Stylus 和 Dark Reader。',
      en: 'A research prototype that brings extensions to the official Chrome app for Android. Stylus and Dark Reader both ran on a test phone.',
      ja: 'Android 版の公式 Chrome に拡張機能を組み込む研究用プロトタイプ。実機で Stylus と Dark Reader の動作を確認しました。',
    },
  },
  {
    name: 'TeleVault',
    screenshot: {
      file: 'televault.webp',
      caption: {
        zh: '下载与归档概览（演示数据）',
        en: 'Downloads and archives with sample data',
        ja: 'ダウンロードとアーカイブの概要（サンプルデータ）',
      },
    },
    repo: '100pangci/TeleVault',
    inBiography: true,
    category: 'nas',
    stack: ['Go', 'Vue', 'SQLite'],
    description: {
      zh: '归档盘没挂载时，先把 Telegram 文件暂存到 NAS。挂载后可分批确认归档，校验通过再清理暂存文件。',
      en: 'Stage Telegram files on a NAS while the archive drive is offline. Mount the drive and approve a batch. TeleVault verifies each copy before cleanup.',
      ja: '保存先のドライブが未接続でも、Telegram のファイルを NAS に一時保存。マウント後にまとめて承認し、コピーを検証してから一時ファイルを削除します。',
    },
  },
  {
    name: 'Noxfold-Sync',
    screenshot: {
      file: 'noxfold.jpg',
      portrait: true,
      caption: {
        zh: '同步状态页的深浅两种主题',
        en: 'Sync status in dark and light themes',
        ja: '同期状況画面のダークテーマとライトテーマ',
      },
    },
    repo: '100pangci/Noxfold-Sync',
    inBiography: true,
    category: 'android',
    stack: ['Kotlin', 'Compose', 'Syncthing'],
    description: {
      zh: '在 Syncthing-Fork 基础上重写了界面和后台服务。Android 手机无需 root，就能和电脑直接同步文件夹。',
      en: 'An Android client based on Syncthing-Fork with a rewritten interface and background service. Sync folders directly between devices without root.',
      ja: 'Syncthing-Fork をベースに Android の画面とバックグラウンドサービスを刷新。root 権限なしで端末間のフォルダを直接同期できます。',
    },
  },
  {
    name: 'PaperVaultQR',
    screenshot: {
      file: 'papervault.png',
      caption: {
        zh: '二维码分片与打印设置',
        en: 'QR code chunking and print settings',
        ja: 'QR コードの分割と印刷の設定',
      },
    },
    repo: '100pangci/PaperVaultQR',
    inBiography: true,
    category: 'tools',
    stack: ['Python', 'QR', 'DOCX'],
    description: {
      zh: '把文件拆成一组二维码，排版到 A4 纸上打印备份。需要恢复时，扫描纸上的二维码就能重新拼出原文件。',
      en: 'Turn a file into QR codes laid out for printing on A4 paper. Scan the printed codes to reconstruct the original file.',
      ja: 'ファイルを複数の QR コードに分けて A4 用紙に印刷し、紙でバックアップ。印刷したコードをスキャンすると元のファイルを復元できます。',
    },
  },
  {
    name: 'fnOS-Container-Edition',
    repo: '100pangci/fnOS-Container-Edition',
    category: 'nas',
    stack: ['Python', 'OCI', 'Podman'],
    description: {
      zh: '用自备的飞牛官方 ISO 在本地构建容器镜像，让 fnOS 桌面和应用共享宿主机的 Linux 内核。社区实验项目。',
      en: 'A community experiment that builds a container image locally from your own fnOS ISO. The desktop and apps share the Linux host kernel.',
      ja: '手元の公式 ISO からコンテナイメージを作るコミュニティの実験プロジェクト。ホストの Linux カーネル上で fnOS のデスクトップとアプリを動かします。',
    },
  },
  {
    name: 'XFS-for-Windows',
    repo: '100pangci/XFS-for-Windows',
    inBiography: true,
    category: 'systems',
    stack: ['C++20', 'WinFsp', 'XFS'],
    description: {
      zh: '在 Windows 下直接读取和格式化 XFS v5 文件系统。通过 WinFsp 挂载读写仅支持特定配置和设备。',
      en: 'Read and format XFS v5 filesystems directly on Windows. Read-write mounts through WinFsp are limited to specific configurations and devices.',
      ja: 'Windows 上で XFS v5 の読み取りとフォーマットができます。WinFsp 経由で書き込みもできるのは一部の構成とデバイスに限られます。',
    },
  },
  {
    name: 'Lunavane',
    repo: '100pangci/Lunavane',
    category: 'android',
    stack: ['Kotlin', 'ZeroTier', 'VpnService'],
    description: {
      zh: '开发中的第三方 Android 客户端。一个 VPN 接口可同时接入多个 ZeroTier 网络，支持按应用分流。',
      en: 'An independent Android client in development. Join multiple ZeroTier networks through one VPN interface and choose which apps use it.',
      ja: '開発中の非公式 Android クライアント。1 つの VPN インターフェースで複数の ZeroTier ネットワークに接続し、VPN を使うアプリを選べます。',
    },
  },
  {
    name: 'vn_patch',
    repo: 'GalGame-Work/vn_patch',
    inBiography: true,
    category: 'vn',
    stack: ['BitTorrent', 'eD2k'],
    description: {
      zh: '整理和保存视觉小说汉化补丁。可以按增量归档的文件清单查找某部作品的补丁收录在哪一批。',
      en: 'An archive of Chinese translation patches for visual novels. File lists help readers find the batch that contains a particular patch.',
      ja: 'ビジュアルノベルの中国語翻訳パッチを集めたアーカイブ。追加分ごとのファイル一覧から、目当てのパッチの収録先を探せます。',
    },
  },
  {
    name: 'VNDB-GUI-Rs',
    repo: '100pangci/VNDB-GUI-Rs',
    inBiography: true,
    category: 'vn',
    stack: ['Rust', 'CPUI', 'VNDB'],
    description: {
      zh: '用原名或编号查询 VNDB，选好原版和汉化版本，再按自定义模板把开发商、发售日和汉化组等信息拼成文件名。',
      en: 'Look up a visual novel by title or VNDB ID. Pick the original and Chinese releases, then build a filename from their details using a custom template.',
      ja: '作品名や VNDB ID で検索して原版と中国語版を選択。発売日や翻訳チーム名などをテンプレートに沿ってファイル名にまとめます。',
    },
  },
  {
    name: 'Binary-Patcher-Rs',
    repo: '100pangci/Binary-Patcher-Rs',
    inBiography: true,
    category: 'tools',
    stack: ['Rust', 'HDiffPatch'],
    description: {
      zh: '比较新旧文件或整个目录，生成二进制差分补丁。应用前备份原文件，校验失败时自动回滚。',
      en: 'Build binary patches by comparing two files or entire directories. The patcher backs up the originals and rolls back automatically if verification fails.',
      ja: '新旧のファイルやディレクトリ全体を比較してバイナリ差分パッチを作成。適用前に元のファイルをバックアップし、検証に失敗すると自動で元に戻します。',
    },
  },
  {
    name: '100pangci',
    repo: '100pangci/100pangci',
    category: 'web',
    stack: ['Markdown', 'SVG'],
    description: {
      zh: '用自适应插图展示开发理念、工作流程和技术栈的 GitHub 个人主页。',
      en: 'A GitHub profile with responsive illustrations of my workflow, engineering principles and tech stack.',
      ja: '開発の考え方や作業の流れ、技術スタックを図で紹介する GitHub プロフィール。',
    },
  },
  {
    name: 'Anime-Information',
    repo: '100pangci/Anime-Information',
    category: 'tools',
    stack: ['Agent Skills', 'Shell'],
    description: {
      zh: '帮助智能体识别本地动画文件、匹配外挂字幕并拟定整理方案。',
      en: 'An agent skill for identifying local anime files, matching subtitles and planning library cleanup.',
      ja: '手元のアニメ動画を識別し、外部字幕を照合して整理方法を提案するエージェントスキル。',
    },
  },
  {
    name: 'Blog-ywpc',
    repo: '100pangci/Blog-ywpc',
    category: 'web',
    stack: ['VitePress', 'GitHub Pages'],
    description: {
      zh: '用 VitePress 搭建的个人博客，收录中、英、日三语技术文章。',
      en: 'A personal VitePress blog with technical articles in Chinese, English and Japanese.',
      ja: '中国語・英語・日本語で技術記事を公開する VitePress 製の個人ブログ。',
    },
  },
  {
    name: 'Border-World',
    repo: '100pangci/Border-World',
    category: 'games',
    stack: ['Minecraft', 'Fabric', 'Java'],
    description: {
      zh: '在出生区周围保留原版地形，在外围重现旧版 Minecraft 的边境之地。',
      en: 'A Minecraft mod that recreates the Far Lands beyond a vanilla spawn region.',
      ja: 'スポーン地点周辺の通常地形を残し、その外側に旧版のファーランドを再現する Minecraft Mod。',
    },
  },
  {
    name: 'DateNote-Weii',
    repo: '100pangci/DateNote-Weii',
    inBiography: true,
    category: 'android',
    stack: ['Kotlin', 'Jetpack Compose'],
    description: {
      zh: '支持自然语言录入、日历查看和到期提醒的本地日程应用。',
      en: 'An offline calendar app with natural language entry and due date reminders.',
      ja: '自然言語での入力、カレンダー表示、期限の通知に対応したローカル保存型の予定管理アプリ。',
    },
  },
  {
    name: 'DiskTree-GUI',
    repo: '100pangci/DiskTree-GUI',
    category: 'tools',
    stack: ['Kotlin Multiplatform', 'Compose Multiplatform'],
    description: {
      zh: '在桌面和安卓设备上浏览已导出的目录树，逐层展开文件夹。',
      en: 'Browse exported directory trees on desktop and Android without rescanning the disk.',
      ja: '保存したディレクトリツリーをパソコンと Android で閲覧できるビューア。',
    },
  },
  {
    name: 'fcitx5-android',
    repo: '100pangci/fcitx5-android',
    upstream: 'fcitx5-android/fcitx5-android',
    category: 'android',
    stack: ['Fcitx5', 'Android'],
    description: {
      zh: '将 Fcitx5 输入法框架及多种输入引擎移植到安卓平台。',
      en: 'An Android port of the Fcitx5 input method framework and engines.',
      ja: 'Fcitx5 の入力フレームワークと各種入力エンジンの Android 移植版。',
    },
  },
  {
    name: 'Fedora-NAS-Config',
    repo: '100pangci/Fedora-NAS-Config',
    inBiography: true,
    category: 'nas',
    stack: ['Fedora Server', 'Samba', 'XFS'],
    description: {
      zh: '为日常维护和故障恢复整理的 Fedora 家用 NAS 脱敏配置快照。',
      en: 'A sanitized Fedora Server NAS configuration snapshot for maintenance and disaster recovery.',
      ja: '保守や障害復旧に使えるよう、機密情報を除いた Fedora Server の NAS 設定一式。',
    },
  },
  {
    name: 'Hash-mapper-cli',
    repo: '100pangci/Hash-mapper-cli',
    category: 'tools',
    stack: ['Rust', 'CLI', 'SHA-256'],
    description: {
      zh: '按哈希前缀批量重命名文件，保留映射表以便校验和还原。',
      en: 'Renames files using hash prefixes and saves a mapping for verification and restoration.',
      ja: 'ハッシュの先頭部分でファイルを一括改名し、照合と復元に使える対応表を保存。',
    },
  },
  {
    name: 'KF-Mobile',
    repo: '100pangci/KF-Mobile',
    category: 'android',
    stack: ['Kotlin Multiplatform', 'Compose Multiplatform', 'Material 3'],
    description: {
      zh: '绯月论坛的非官方安卓客户端，支持浏览版块、阅读帖子和深色模式。',
      en: 'An unofficial Android client for browsing and reading KF forum threads in light or dark mode.',
      ja: '掲示板やスレッドをダークモードでも閲覧できる緋月フォーラムの非公式 Android クライアント。',
    },
  },
  {
    name: 'KF-TM',
    repo: '100pangci/KF-TM',
    category: 'web',
    stack: ['Tampermonkey', 'JavaScript'],
    description: {
      zh: '恢复绯月论坛的旧版布局，保留新版链接和表单操作的用户脚本。',
      en: 'A userscript that restores the classic KF forum layout while preserving current links and forms.',
      ja: '現行のリンクとフォームを維持しながら緋月フォーラムを旧レイアウトに戻すユーザースクリプト。',
    },
  },
  {
    name: 'Localsend-Cli-Container',
    repo: '100pangci/Localsend-Cli-Container',
    category: 'nas',
    stack: ['LocalSend', 'Podman', 'CLI'],
    description: {
      zh: '在 Podman 容器中运行 LocalSend 命令行客户端，接收局域网文件。',
      en: 'Runs the LocalSend CLI in a Podman container to receive files over the local network.',
      ja: 'Podman コンテナで LocalSend CLI を動かし、LAN 内の端末からファイルを受信。',
    },
  },
  {
    name: 'mpv-android',
    repo: '100pangci/mpv-android',
    inBiography: true,
    upstream: 'abdallahmehiz/mpv-android',
    category: 'android',
    stack: ['Kotlin', 'libmpv', 'DASH'],
    description: {
      zh: '为安卓应用封装 libmpv，支持多个播放器实例和 DASH 流媒体。',
      en: 'An Android library for running multiple libmpv players and streaming DASH video.',
      ja: '複数のプレーヤーと DASH 配信に対応した Android 向け libmpv ライブラリ。',
    },
  },
  {
    name: 'mpv_PlayKit_TLS',
    repo: '100pangci/mpv_PlayKit_TLS',
    category: 'tools',
    stack: ['mpv', 'Lua', 'uosc'],
    description: {
      zh: '为 Windows 和 Linux 打包的便携版 mpv，内置时间轴预览和在线播放。',
      en: 'Portable mpv for Windows and Linux with timeline previews and online video playback.',
      ja: 'タイムラインのプレビューとネット動画の再生に対応した Windows・Linux 向けポータブル版 mpv。',
    },
  },
  {
    name: 'mpvKt',
    repo: '100pangci/mpvKt',
    inBiography: true,
    upstream: 'abdallahmehiz/mpvKt',
    category: 'android',
    stack: ['Kotlin', 'Jetpack Compose', 'mpv'],
    description: {
      zh: '基于 mpv 的安卓播放器，自动匹配字幕字体，截图时可选是否保留字幕。',
      en: 'An Android mpv player that finds subtitle fonts and captures screenshots with or without subtitles.',
      ja: '字幕フォントを自動で探し、字幕の有無を選んで画面を保存できる Android 用 mpv プレーヤー。',
    },
  },
  {
    name: 'My-Firefox-Bookmark-Tree',
    repo: '100pangci/My-Firefox-Bookmark-Tree',
    category: 'tools',
    stack: ['Python', 'Firefox', 'HTML'],
    description: {
      zh: '从 Firefox 导出的书签中提取文件夹层级，生成不含网址的目录树。',
      en: 'Turns exported Firefox bookmarks into a text tree of folders, leaving out individual links.',
      ja: 'Firefox のブックマークからフォルダーの階層だけを取り出し、ツリー形式で出力。',
    },
  },
  {
    name: 'MyTools',
    repo: '100pangci/MyTools',
    category: 'tools',
    stack: ['Python', 'PowerShell', 'JavaScript'],
    description: {
      zh: '自用脚本合集，用来压缩视频、批量缩放图片和拆分合并 Excel 文件。',
      en: 'Personal scripts for compressing videos, resizing images in batches, and splitting or merging Excel files.',
      ja: '動画の圧縮、画像の一括リサイズ、Excel ファイルの分割・結合に使う個人用のスクリプト集。',
    },
  },
  {
    name: 'nodewarden',
    repo: '100pangci/nodewarden',
    upstream: 'shuaiplus/nodewarden',
    category: 'web',
    stack: ['TypeScript', 'Cloudflare Workers', 'Bitwarden'],
    description: {
      zh: '运行在 Cloudflare Workers 上的密码库服务，兼容 Bitwarden。',
      en: 'A Bitwarden-compatible password vault server that runs on Cloudflare Workers.',
      ja: 'Cloudflare Workers 上で動く Bitwarden 互換のパスワード管理サーバー。',
    },
  },
  {
    name: 'open-webui-pure',
    repo: '100pangci/open-webui-pure',
    inBiography: true,
    upstream: 'open-webui/open-webui',
    category: 'web',
    stack: ['Python', 'SQLite', 'OpenAI API'],
    description: {
      zh: '适合个人自托管的轻量版 Open WebUI，可连接兼容 OpenAI 的接口。',
      en: 'A lightweight, self-hosted edition of Open WebUI for personal use with OpenAI-compatible APIs.',
      ja: 'OpenAI 互換 API に接続できる、個人のセルフホスト向け軽量版 Open WebUI。',
    },
  },
  {
    name: 'PCL-CE',
    repo: '100pangci/PCL-CE',
    upstream: 'PCL-Community/PCL-CE',
    category: 'games',
    stack: ['C#', '.NET', 'Minecraft'],
    description: {
      zh: '由社区维护的 Minecraft 启动器，支持 Windows 和 Linux。',
      en: 'A community-maintained Minecraft launcher for Windows and Linux desktops.',
      ja: 'Windows と Linux に対応する、コミュニティ版の Minecraft ランチャー。',
    },
  },
  {
    name: 'quleme',
    repo: '100pangci/quleme',
    upstream: 'sky22333/luleme',
    category: 'android',
    stack: ['Kotlin', 'Jetpack Compose', 'WebDAV'],
    description: {
      zh: '在本地记录个人健康习惯，通过月度热力图查看频率变化，支持应用锁。',
      en: 'A private health tracker with local storage, monthly heatmaps, and an app lock.',
      ja: '健康習慣を端末に記録し、月別のヒートマップで頻度を確認できるアプリ。ロック機能付き。',
    },
  },
  {
    name: 'rattle',
    repo: '100pangci/rattle',
    upstream: 'anthropics/rattle',
    category: 'systems',
    stack: ['Dependent types', 'Formal verification'],
    description: {
      zh: '采用依赖类型的实验性编程语言，探索如何验证从源码到机器码的程序行为。',
      en: 'An experimental language using dependent types to verify programs from source code down to machine code.',
      ja: '依存型を使い、ソースコードから機械語までプログラムの正しさを検証するための実験的な言語。',
    },
  },
  {
    name: 'Salt-Reactor',
    repo: '100pangci/Salt-Reactor',
    category: 'tools',
    stack: ['Kotlin', 'Compose Canvas', 'WASAPI'],
    description: {
      zh: '在椒盐音乐 Windows 版的歌词背后，让 709 根反应堆控制棒随音乐起伏。',
      en: 'A Salt Player for Windows plugin that moves 709 reactor rods to the music behind the lyrics.',
      ja: 'Windows 版 Salt Player の歌詞の背後で、709 本の制御棒が音楽に合わせて動くプラグイン。',
    },
  },
  {
    name: 'SnapEdge',
    repo: '100pangci/SnapEdge',
    category: 'vn',
    stack: ['C#', 'WPF', 'Windows'],
    description: {
      zh: '在 Windows 掌机上轻触屏幕边缘的悬浮按钮，即可保存视觉小说的游戏画面。',
      en: 'A floating screenshot button for capturing visual novel scenes on Windows handhelds with one tap.',
      ja: 'Windows 携帯ゲーム機で、画面端のボタンをタップしてノベルゲームの場面を保存。',
    },
  },
  {
    name: 'Syncthing-for-magisk',
    repo: '100pangci/Syncthing-for-magisk',
    inBiography: true,
    category: 'android',
    stack: ['Shell', 'Magisk', 'Syncthing'],
    description: {
      zh: '通过 Magisk 让 Syncthing 开机自启，在安卓后台持续同步文件。',
      en: 'A Magisk module that starts Syncthing at boot and keeps files syncing in the background.',
      ja: 'Android 起動時に Syncthing を立ち上げ、バックグラウンドでファイルを同期する Magisk モジュール。',
    },
  },
  {
    name: 'tdl',
    repo: '100pangci/tdl',
    upstream: 'iyear/tdl',
    category: 'tools',
    stack: ['Go', 'Telegram', 'CLI'],
    description: {
      zh: '在命令行上传和下载 Telegram 文件、转发消息，并将聊天记录导出为 JSON。',
      en: 'A Telegram command-line tool for file transfers, message forwarding, and exporting chat history to JSON.',
      ja: 'Telegram のファイル転送、メッセージ転送、チャット履歴の JSON 出力に対応するコマンドラインツール。',
    },
  },
  {
    name: 'terraria',
    repo: '100pangci/terraria',
    category: 'games',
    stack: ['Docker', 'Terraria', 'TShock'],
    description: {
      zh: '用 Docker 部署泰拉瑞亚联机服务器，支持原版和 TShock。',
      en: 'Docker images for hosting vanilla and TShock Terraria servers.',
      ja: 'バニラ版と TShock 版に対応した Terraria サーバー用 Docker イメージ。',
    },
  },
  {
    name: 'TL-key',
    repo: '100pangci/TL-key',
    category: 'android',
    stack: ['Android', 'Kotlin', 'BLE'],
    description: {
      zh: '台铃电动车的非官方手机钥匙，支持蓝牙开锁、寻车和多车切换。',
      en: 'An unofficial Android key for unlocking, locating and switching between TAILG electric scooters.',
      ja: '台鈴の電動スクーターを Bluetooth で解錠できる非公式アプリ。複数台の切り替えにも対応。',
    },
  },
  {
    name: 'Translater-Helper',
    repo: '100pangci/Translater-Helper',
    inBiography: true,
    category: 'tools',
    stack: ['Tauri 2', 'Vue 3', 'LLM'],
    description: {
      zh: '桌面翻译助手，给出中文译文，结合例句讲解词汇和语法。',
      en: 'A desktop translator that pairs Chinese translations with vocabulary notes, grammar explanations and examples.',
      ja: '中国語訳に加え、語彙や文法を例文付きで解説するデスクトップアプリ。',
    },
  },
  {
    name: 'VN-Information',
    repo: '100pangci/VN-Information',
    category: 'vn',
    stack: ['OpenCode', 'Python'],
    description: {
      zh: '识别视觉小说的具体发行版本，按自定义规则预览批量重命名结果。',
      en: 'An OpenCode skill that identifies visual novel editions and previews batch renames using custom rules.',
      ja: 'ノベルゲームのバージョンを判別し、ファイル名の一括変更をプレビューできる OpenCode スキル。',
    },
  },
  {
    name: 'VNventory',
    repo: '100pangci/VNventory',
    inBiography: true,
    category: 'vn',
    stack: ['Android', 'Kotlin', 'Jetpack Compose'],
    description: {
      zh: '为实体版视觉小说建书架，按版本统计盒数，逐盒记录实际花费。',
      en: 'An Android catalog for physical visual novels that tracks each edition, copy and purchase price.',
      ja: 'ノベルゲームのパッケージ版を管理し、版ごとの所持数や一箱ずつの購入額を記録できる Android アプリ。',
    },
  },
  {
    name: 'Angel-Beats-Guide',
    repo: 'GalGame-Work/Angel-Beats-Guide',
    category: 'vn',
    stack: ['HTML', 'Walkthrough'],
    description: {
      zh: '《天使的心跳》中文攻略网页，列出各条路线的选项和成就获取条件。',
      en: 'A Chinese walkthrough for Angel Beats! -1st beat- covering route choices and achievement requirements.',
      ja: '『Angel Beats! -1st beat-』のルート別選択肢と実績の取得条件をまとめた中国語攻略サイト。',
    },
  },
  {
    name: 'Boku-wa-Tenshi-Janai-yo-CN-Patch',
    repo: 'GalGame-Work/Boku-wa-Tenshi-Janai-yo-CN-Patch',
    category: 'vn',
    stack: ['Enigma Virtual Box', 'WinRAR'],
    description: {
      zh: '《我不是天使》汉化补丁，收录翻译文本、校对稿、修图和打包文件。',
      en: 'Chinese patch for Boku wa Tenshi Janai yo, including edited scripts, localized graphics and packaging files.',
      ja: '『僕は天使じゃないよ』の中国語化パッチ。翻訳・校正原稿や画像、パッケージ用ファイルを収録。',
    },
  },
  {
    name: 'Doutei-Aniki-PSD',
    repo: 'GalGame-Work/Doutei-Aniki-PSD',
    category: 'vn',
    stack: ['Photoshop', 'PSD', 'PNG'],
    description: {
      zh: '《童贞兄妹》汉化修图素材，包含可编辑的图层文件和导出的图片。',
      en: 'Editable Photoshop files and exported graphics for the Chinese localization of Doutei Aniki.',
      ja: '『Doutei Aniki』の中国語化に使うレイヤー付きの Photoshop データと書き出し画像。',
    },
  },
  {
    name: 'How-To-Ask-Questions-The-Smart-Way-Galgame',
    repo: 'GalGame-Work/How-To-Ask-Questions-The-Smart-Way-Galgame',
    inBiography: true,
    upstream: 'ryanhanwu/How-To-Ask-Questions-The-Smart-Way',
    category: 'vn',
    stack: ['Markdown', 'PDF'],
    description: {
      zh: '面向 Galgame 玩家的《提问的智慧》，介绍如何描述问题和寻求帮助。',
      en: 'A guide for visual novel players on describing problems and asking for help effectively.',
      ja: 'ノベルゲームのプレイヤー向けに、困りごとの伝え方や質問のコツをまとめたガイド。',
    },
  },
  {
    name: 'Kaitai-Sounyuu-Shinsho-CN-Patch',
    repo: 'GalGame-Work/Kaitai-Sounyuu-Shinsho-CN-Patch',
    category: 'vn',
    stack: ['MoleBox', 'WinRAR'],
    description: {
      zh: '《解体挿入新書》汉化补丁，包含中文场景脚本、修图素材和自解压安装包。',
      en: 'A Chinese patch for Kaitai Sounyuu Shinsho with translated scripts, edited graphics and a self-extracting installer.',
      ja: '『解体挿入新書』の中国語化パッチ。翻訳済みシナリオ、加工画像、自己解凍形式のインストーラーを収録。',
    },
  },
  {
    name: 'Kanon-PSD',
    repo: 'GalGame-Work/Kanon-PSD',
    category: 'vn',
    stack: ['Photoshop', 'PSD', 'Android'],
    description: {
      zh: '《Kanon》安卓版汉化修图素材，收录分层源文件、图片和文本。',
      en: 'Layered Photoshop files, graphics and text for localizing the Android edition of Kanon into Chinese.',
      ja: 'Android 版『Kanon』の中国語化に使うレイヤー付きの画像データとテキスト。',
    },
  },
  {
    name: 'Shokusainomiyako-CN-Patch',
    repo: 'GalGame-Work/Shokusainomiyako-CN-Patch',
    category: 'vn',
    stack: ['XP3', 'Photoshop', 'Enigma Protector'],
    description: {
      zh: '《触祭之都》简体中文补丁，包含原文、修图源文件和安装程序。',
      en: 'A Simplified Chinese patch for Shokusainomiyako with original scripts, editable graphics and an installer.',
      ja: '『触祭の都』の簡体字中国語パッチ。原文、編集用画像、インストーラーを収録。',
    },
  },
  {
    name: 'vn_patch_auto',
    repo: 'GalGame-Work/vn_patch_auto',
    category: 'vn',
    stack: ['Rust', 'SvelteKit', 'SQLite'],
    description: {
      zh: '采集、识别和归档视觉小说汉化补丁，支持人工审核、检索和 Telegram 发布。',
      en: 'Collect, review, archive and search Chinese translation patches for visual novels, then publish them to Telegram.',
      ja: 'ノベルゲームの中国語化パッチを収集・整理し、手動審査や検索、Telegram への投稿に対応。',
    },
  },
  {
    name: 'Batch-Unpack',
    repo: '100pangci/Batch-Unpack',
    inBiography: true,
    archived: true,
    category: 'tools',
    stack: ['Rust', 'CLI'],
    description: {
      zh: '批量解压多种格式的嵌套压缩包，自动修正 GBK 中文文件名乱码。',
      en: 'Recursively extracts archives in multiple formats and fixes garbled GBK filenames.',
      ja: '複数形式の入れ子のアーカイブを一括展開し、GBK ファイル名の文字化けを修正。',
    },
  },
  {
    name: 'Binary-Patcher',
    repo: '100pangci/Binary-Patcher',
    inBiography: true,
    archived: true,
    category: 'tools',
    stack: ['Python', 'HDiffPatch'],
    description: {
      zh: '为整个目录生成和应用二进制差分补丁，支持一键回滚。',
      en: 'Creates and applies binary patches for entire directories with one-click rollback.',
      ja: 'ディレクトリ全体のバイナリ差分パッチを作成・適用し、ワンクリックで元に戻せるツール。',
    },
  },
  {
    name: 'EfuSeek',
    repo: '100pangci/EfuSeek',
    inBiography: true,
    archived: true,
    category: 'nas',
    stack: ['Rust', 'GTK4', 'SQLite'],
    description: {
      zh: '在 Linux 桌面搜索 Everything 文件清单，NAS 离线时也能查找文件名。',
      en: 'Search Everything file lists on Linux even when the NAS is offline.',
      ja: 'NAS がオフラインでも Everything のファイル一覧を検索できる Linux デスクトップアプリ。',
    },
  },
  {
    name: 'Terminal-Raytracer',
    repo: '100pangci/Terminal-Raytracer',
    inBiography: true,
    archived: true,
    category: 'tools',
    stack: ['Python', 'ASCII', 'ANSI'],
    description: {
      zh: '只用 Python 标准库在终端渲染三维场景，用字符表现阴影、雾和镜面反射。',
      en: 'A terminal ray tracer that renders shadows, fog, and reflections using only the Python standard library.',
      ja: 'Python 標準ライブラリだけで、影や霧、反射のある 3D シーンを端末に描くレイトレーサー。',
    },
  },
  {
    name: 'Usage-Widget',
    repo: '100pangci/Usage-Widget',
    inBiography: true,
    archived: true,
    category: 'tools',
    stack: ['Python', 'PySide6'],
    description: {
      zh: '可用插件扩展的桌面监控悬浮窗，支持分区显隐和插件热重载。',
      en: 'A floating desktop monitor with toggleable panels and plugins that reload on demand.',
      ja: 'パネルごとに表示を切り替え、プラグインをその場で再読み込みできるデスクトップ用の監視ウィジェット。',
    },
  },
  {
    name: 'VNDB-GUI',
    repo: '100pangci/VNDB-GUI',
    inBiography: true,
    archived: true,
    category: 'vn',
    stack: ['Python', 'VNDB API'],
    description: {
      zh: '按标题或编号查询 VNDB 发行信息，生成统一格式的视觉小说文件名。',
      en: 'A desktop tool that looks up VNDB releases and generates consistent filenames for visual novels.',
      ja: 'タイトルや ID で VNDB を検索し、発売情報から統一形式のファイル名を生成。',
    },
  },
]

// 首页只展示前三项。作品页始终列出完整清单。
export const featuredProjects = projects.slice(0, 3)
export const categories = [...new Set(projects.map(p => p.category))]
