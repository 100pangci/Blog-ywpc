import type { LocaleData } from './index'

const ja: LocaleData = {
  key: 'ja',
  label: '日本語',
  lang: 'ja-JP',
  description: '個人ブログ - 技術ノート / 日常 / 作品一覧',
  nav: [
    { text: 'ホーム', link: '/ja/' },
    { text: 'ブログ', link: '/ja/posts/' },
    { text: '日常', link: '/ja/life/' },
    { text: '作品一覧', link: '/ja/gallery/' },
    { text: '私について', link: '/ja/about' },
  ],
  outlineLabel: '目次',
  editText: 'GitHub で編集',
  lastUpdatedText: '最終更新',
  docFooterPrev: '前へ',
  docFooterNext: '次へ',
  darkModeSwitchLabel: 'テーマ',
  sidebarMenuLabel: 'メニュー',
  returnToTopLabel: 'トップへ戻る',
  notFound: {
    title: 'ページが見つかりません',
    quote: 'お探しのページは見つかりませんでした。',
    linkLabel: 'ホームに戻る',
    linkText: 'ホームに戻る',
  },
  search: {
    buttonText: '検索',
    buttonAriaLabel: '記事を検索',
    noResultsText: '関連する結果は見つかりませんでした',
    resetButtonTitle: 'クエリをクリア',
    selectText: '選択',
    navigateText: '移動',
    closeText: '閉じる',
  },
}

export const messages = {
  nav: {
    home: 'ホーム',
    tech: 'ブログ',
    life: '日常',
    gallery: '作品一覧',
    about: '私について',
  },
  projects: {
    featured: '主なプロジェクト',
    seeAll: 'すべての作品',
    recent: '最近の記事',
    categories: 'カテゴリー',
    systems: 'システム・ブラウザー',
    nas: 'NAS',
    android: 'Android',
    vn: '中国語化・保存',
    tools: 'ツール',
    view: '{name} のスクリーンショットを見る',
    count: '全 {count} 件',
  },
  lightbox: {
    close: '閉じる',
    prev: '前の画像',
    next: '次の画像',
    reset: 'リセット',
  },
  blogList: {
    search: '記事を検索...',
    all: 'すべて',
    prev: '← 前へ',
    next: '次へ →',
    jump: '移動',
    pageNumber: '移動先のページ番号',
    pageInfo: '{current} / {total} ページ · {count} 件',
    empty: '該当する記事が見つかりませんでした。検索をクリアするか、タグを変更してみてください。',
    readingTime: '約 {min} 分',
    perPage: '表示数',
    unit: '件',
  },
  postMeta: {
    breadcrumb: 'ブログ',
    readingTime: '約 {min} 分',
    outline: '目次',
  },
  postNav: {
    prev: '← 前の記事',
    next: '次の記事 →',
  },
  busuanzi: {
    sitePV: '総訪問数: {count}',
    siteUV: '訪問者数: {count}',
    pagePV: '記事の閲覧数: {count}',
  },
  giscus: {
    loading: 'コメントを読み込み中...',
  },
  backToTop: 'トップへ戻る',
  dateLocale: 'ja-JP',
}

export default ja
