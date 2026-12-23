import type { Locale } from '../i18n'

export interface Project {
  name: string
  repo: string
  category: 'systems' | 'nas' | 'android' | 'vn' | 'tools'
  stack: string[]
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
    category: 'tools',
    stack: ['Rust', 'HDiffPatch'],
    description: {
      zh: '比较新旧文件或整个目录，生成二进制差分补丁。应用前备份原文件，校验失败时自动回滚。',
      en: 'Build binary patches by comparing two files or entire directories. The patcher backs up the originals and rolls back automatically if verification fails.',
      ja: '新旧のファイルやディレクトリ全体を比較してバイナリ差分パッチを作成。適用前に元のファイルをバックアップし、検証に失敗すると自動で元に戻します。',
    },
  },
]

// 顺序同时决定作品页的排列和首页、关于页的精选项目。
export const featuredProjects = projects.slice(0, 3)
