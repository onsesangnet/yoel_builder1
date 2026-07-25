export type Language = 'ko' | 'en' | 'ja' | 'zh';

export interface Translations {
  appName: string;
  appSubtitle: string;
  searchPlaceholder: string;
  allBookmarks: string;
  favoritesPinned: string;
  categoriesHeader: string;
  tagFilter: string;
  clearFilter: string;
  totalBookmarks: string;
  totalVisits: string;
  restoreDefaults: string;
  newBookmark: string;
  batchSelect: string;
  backupAndImport: string;
  deleteSelected: string;

  // Sort options
  sortRecent: string;
  sortPopular: string;
  sortTitle: string;
  sortOldest: string;

  // View modes
  cardView: string;
  listView: string;
  speedDialView: string;

  // Card / List item
  addFavorite: string;
  removeFavorite: string;
  visits: string;
  copyUrl: string;
  edit: string;
  delete: string;
  openInNewTab: string;

  // Bookmark Modal
  editBookmarkTitle: string;
  addBookmarkTitle: string;
  urlLabel: string;
  urlPlaceholder: string;
  titleLabel: string;
  titlePlaceholder: string;
  autoTitleButton: string;
  categoryLabel: string;
  newCategoryButton: string;
  otherCategory: string;
  tagsLabel: string;
  tagsPlaceholder: string;
  addTagButton: string;
  memoLabel: string;
  memoPlaceholder: string;
  pinFavoriteCheckbox: string;
  cancel: string;
  saveEditButton: string;
  saveBookmarkButton: string;

  // Category Modal
  manageCategoriesTitle: string;
  addCategoryHeading: string;
  categoryNamePlaceholder: string;
  createCategoryButton: string;
  registeredCategories: string;
  deleteCategory: string;
  close: string;

  // Import Export Modal
  exportTab: string;
  importTab: string;
  exportDescription: string;
  jsonExportTitle: string;
  jsonExportDesc: string;
  htmlExportTitle: string;
  htmlExportDesc: string;
  importDescription: string;
  clickToSelectFile: string;
  dragOrSelectFile: string;
  parsingFile: string;
  detectedBookmarks: string;
  moreItems: string;
  applyImport: string;

  // Toasts & Confirmations
  toastFavAdded: string;
  toastFavRemoved: string;
  toastCopied: string;
  toastCopyFailed: string;
  toastSaved: string;
  toastAdded: string;
  confirmDeleteBookmark: string;
  toastDeleted: string;
  confirmBatchDelete: string;
  toastBatchDeleted: string;
  toastCategoryExists: string;
  toastCategoryAdded: string;
  confirmDeleteCategory: string;
  toastCategoryDeleted: string;
  toastImportSuccess: string;
  confirmRestoreDefaults: string;
  toastRestored: string;

  // Search & Empty state
  noBookmarksFound: string;
  noSearchMatch: string;
  noCategoryMatch: string;
  addFirstBookmark: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  ko: {
    appName: '즐겨찾기 매니저',
    appSubtitle: '스마트 웹 북마크 관리자',
    searchPlaceholder: '제목, URL, 태그 또는 카테고리 검색...',
    allBookmarks: '전체 즐겨찾기',
    favoritesPinned: '즐겨찾기 고정',
    categoriesHeader: '카테고리',
    tagFilter: '태그 필터',
    clearFilter: '필터 해제',
    totalBookmarks: '총 북마크',
    totalVisits: '총 방문 횟수',
    restoreDefaults: '기본 즐겨찾기 목록 복원',
    newBookmark: '새 즐겨찾기',
    batchSelect: '선택 관리',
    backupAndImport: '백업 및 가져오기',
    deleteSelected: '개 삭제',

    sortRecent: '최신순',
    sortPopular: '방문순',
    sortTitle: '이름순 (A-Z)',
    sortOldest: '오래된순',

    cardView: '카드 보기',
    listView: '리스트 보기',
    speedDialView: '스피드 다이얼 보기',

    addFavorite: '즐겨찾기 추가',
    removeFavorite: '즐겨찾기 해제',
    visits: '방문 {count}회',
    copyUrl: 'URL 복사',
    edit: '수정',
    delete: '삭제',
    openInNewTab: '새 탭에서 열기',

    editBookmarkTitle: '즐겨찾기 수정',
    addBookmarkTitle: '새 즐겨찾기 추가',
    urlLabel: '웹사이트 주소 (URL)',
    urlPlaceholder: 'https://naver.com 또는 github.com',
    titleLabel: '제목',
    titlePlaceholder: '예: 네이버, GitHub, ChatGPT',
    autoTitleButton: '도메인명으로 자동 입력',
    categoryLabel: '카테고리',
    newCategoryButton: '새 카테고리',
    otherCategory: '기타',
    tagsLabel: '태그 (Enter 키로 추가)',
    tagsPlaceholder: '예: 코딩, 뉴스, 쇼핑',
    addTagButton: '추가',
    memoLabel: '메모 / 설명 (선택)',
    memoPlaceholder: '사이트에 대한 간단한 노트나 관련 설명을 입력하세요.',
    pinFavoriteCheckbox: '⭐ 상단 즐겨찾기(Favorites)에 고정',
    cancel: '취소',
    saveEditButton: '수정 완료',
    saveBookmarkButton: '즐겨찾기 저장',

    manageCategoriesTitle: '카테고리 관리',
    addCategoryHeading: '새 카테고리 추가',
    categoryNamePlaceholder: '카테고리 이름 (예: 금융, 디자인, 스터디)',
    createCategoryButton: '카테고리 생성',
    registeredCategories: '등록된 카테고리 ({count})',
    deleteCategory: '카테고리 삭제',
    close: '닫기',

    exportTab: '내보내기 (Export)',
    importTab: '가져오기 (Import)',
    exportDescription: '현재 등록된 {count}개의 즐겨찾기 데이터를 백업하거나 다른 브라우저로 내보낼 수 있습니다.',
    jsonExportTitle: 'JSON 데이터 백업',
    jsonExportDesc: '모든 카테고리 & 태그 완벽 보존',
    htmlExportTitle: 'HTML 북마크 내보내기',
    htmlExportDesc: 'Chrome, Safari, Edge 브라우저 호환',
    importDescription: '기존 백업 파일(.json) 또는 웹 브라우저에서 내보낸 북마크 파일(.html)을 불러옵니다.',
    clickToSelectFile: '클릭하여 파일 선택 (.json / .html)',
    dragOrSelectFile: '파일을 드래그하거나 선택하세요',
    parsingFile: '파일을 분석하는 중입니다...',
    detectedBookmarks: '총 {count}개의 즐겨찾기를 감지했습니다.',
    moreItems: '외 {count}개 항목',
    applyImport: '내 목록에 가져오기 적용',

    toastFavAdded: '즐겨찾기 고정에 추가되었습니다.',
    toastFavRemoved: '즐겨찾기 고정이 해제되었습니다.',
    toastCopied: '주소가 클립보드에 복사되었습니다!',
    toastCopyFailed: '클립보드 복사에 실패했습니다.',
    toastSaved: '즐겨찾기가 수정되었습니다.',
    toastAdded: '새 즐겨찾기가 추가되었습니다.',
    confirmDeleteBookmark: '정말로 이 즐겨찾기를 삭제하시겠습니까?',
    toastDeleted: '즐겨찾기가 삭제되었습니다.',
    confirmBatchDelete: '선택한 {count}개의 즐겨찾기를 삭제하시겠습니까?',
    toastBatchDeleted: '{count}개의 즐겨찾기가 삭제되었습니다.',
    toastCategoryExists: '이미 존재하는 카테고리 이름입니다.',
    toastCategoryAdded: '새 카테고리가 추가되었습니다.',
    confirmDeleteCategory: '\'{name}\' 카테고리를 삭제하시겠습니까? (속한 북마크는 \'기타\'로 변경됩니다)',
    toastCategoryDeleted: '카테고리가 삭제되었습니다.',
    toastImportSuccess: '{count}개의 즐겨찾기를 성공적으로 불러왔습니다!',
    confirmRestoreDefaults: '기본 예제 즐겨찾기 목록과 카테고리를 복원하시겠습니까? (기존 항목에 초기 기본 데이터가 병합됩니다)',
    toastRestored: '기본 즐겨찾기 데이터가 복원되었습니다.',

    noBookmarksFound: '검색된 즐겨찾기가 없습니다',
    noSearchMatch: '\'{query}\'에 해당하는 결과가 없습니다. 다른 검색어를 입력해 보세요.',
    noCategoryMatch: '선택한 카테고리 또는 태그에 해당하는 즐겨찾기가 없습니다.',
    addFirstBookmark: '새 즐겨찾기 추가하기',
  },
  en: {
    appName: 'Bookmark Manager',
    appSubtitle: 'Smart Web Bookmark Manager',
    searchPlaceholder: 'Search titles, URLs, tags, or categories...',
    allBookmarks: 'All Bookmarks',
    favoritesPinned: 'Pinned Favorites',
    categoriesHeader: 'Categories',
    tagFilter: 'Tag Filters',
    clearFilter: 'Clear Filter',
    totalBookmarks: 'Total Bookmarks',
    totalVisits: 'Total Visits',
    restoreDefaults: 'Restore Default Bookmarks',
    newBookmark: 'New Bookmark',
    batchSelect: 'Batch Select',
    backupAndImport: 'Backup & Import',
    deleteSelected: ' Items Deleted',

    sortRecent: 'Recent',
    sortPopular: 'Most Visited',
    sortTitle: 'Title (A-Z)',
    sortOldest: 'Oldest',

    cardView: 'Grid View',
    listView: 'List View',
    speedDialView: 'Speed Dial',

    addFavorite: 'Add to Favorites',
    removeFavorite: 'Remove from Favorites',
    visits: '{count} visits',
    copyUrl: 'Copy URL',
    edit: 'Edit',
    delete: 'Delete',
    openInNewTab: 'Open in new tab',

    editBookmarkTitle: 'Edit Bookmark',
    addBookmarkTitle: 'Add New Bookmark',
    urlLabel: 'Website URL',
    urlPlaceholder: 'https://github.com or google.com',
    titleLabel: 'Title',
    titlePlaceholder: 'e.g., GitHub, Google, ChatGPT',
    autoTitleButton: 'Auto-fill from domain',
    categoryLabel: 'Category',
    newCategoryButton: 'New Category',
    otherCategory: 'Other',
    tagsLabel: 'Tags (Press Enter to add)',
    tagsPlaceholder: 'e.g., Coding, News, Shopping',
    addTagButton: 'Add',
    memoLabel: 'Notes / Description (Optional)',
    memoPlaceholder: 'Enter a short note or description for this site.',
    pinFavoriteCheckbox: '⭐ Pin to top Favorites',
    cancel: 'Cancel',
    saveEditButton: 'Save Changes',
    saveBookmarkButton: 'Save Bookmark',

    manageCategoriesTitle: 'Manage Categories',
    addCategoryHeading: 'Add New Category',
    categoryNamePlaceholder: 'Category name (e.g., Finance, Design, Study)',
    createCategoryButton: 'Create Category',
    registeredCategories: 'Registered Categories ({count})',
    deleteCategory: 'Delete Category',
    close: 'Close',

    exportTab: 'Export',
    importTab: 'Import',
    exportDescription: 'Backup your {count} bookmark entries or export to another browser.',
    jsonExportTitle: 'JSON Backup',
    jsonExportDesc: 'Full backup preserving categories and tags',
    htmlExportTitle: 'Export HTML Bookmarks',
    htmlExportDesc: 'Compatible with Chrome, Safari, and Edge',
    importDescription: 'Import existing JSON backup file or browser exported HTML file.',
    clickToSelectFile: 'Click to select file (.json / .html)',
    dragOrSelectFile: 'Drag or select file',
    parsingFile: 'Parsing file contents...',
    detectedBookmarks: 'Detected {count} bookmarks.',
    moreItems: 'and {count} more',
    applyImport: 'Apply Import to My List',

    toastFavAdded: 'Added to pinned favorites.',
    toastFavRemoved: 'Removed from pinned favorites.',
    toastCopied: 'URL copied to clipboard!',
    toastCopyFailed: 'Failed to copy URL.',
    toastSaved: 'Bookmark updated successfully.',
    toastAdded: 'New bookmark added successfully.',
    confirmDeleteBookmark: 'Are you sure you want to delete this bookmark?',
    toastDeleted: 'Bookmark deleted.',
    confirmBatchDelete: 'Delete {count} selected bookmarks?',
    toastBatchDeleted: '{count} bookmarks deleted.',
    toastCategoryExists: 'Category name already exists.',
    toastCategoryAdded: 'New category added.',
    confirmDeleteCategory: 'Delete \'{name}\' category? (Associated bookmarks will move to \'Other\')',
    toastCategoryDeleted: 'Category deleted.',
    toastImportSuccess: 'Successfully imported {count} bookmarks!',
    confirmRestoreDefaults: 'Restore default sample bookmarks and categories?',
    toastRestored: 'Default bookmarks restored.',

    noBookmarksFound: 'No Bookmarks Found',
    noSearchMatch: 'No results found for \'{query}\'. Try searching for something else.',
    noCategoryMatch: 'No bookmarks found in the selected category or tag.',
    addFirstBookmark: 'Add New Bookmark',
  },
  ja: {
    appName: 'ブックマークマネージャー',
    appSubtitle: 'スマートWebブックマーク管理ツール',
    searchPlaceholder: 'タイトル、URL、タグ、カテゴリを検索...',
    allBookmarks: 'すべてのブックマーク',
    favoritesPinned: 'お気に入りピン留め',
    categoriesHeader: 'カテゴリ',
    tagFilter: 'タグフィルター',
    clearFilter: 'フィルター解除',
    totalBookmarks: '総ブックマーク',
    totalVisits: '総訪問回数',
    restoreDefaults: '初期ブックマークを復元',
    newBookmark: '新規ブックマーク',
    batchSelect: '一括選択',
    backupAndImport: 'バックアップ＆インポート',
    deleteSelected: '件削除',

    sortRecent: '最新順',
    sortPopular: '訪問数順',
    sortTitle: '名前順 (A-Z)',
    sortOldest: '古い順',

    cardView: 'カード表示',
    listView: 'リスト表示',
    speedDialView: 'スピードダイヤル',

    addFavorite: 'お気に入りに追加',
    removeFavorite: 'お気に入りを解除',
    visits: '訪問 {count}回',
    copyUrl: 'URLをコピー',
    edit: '編集',
    delete: '削除',
    openInNewTab: '新しいタブで開く',

    editBookmarkTitle: 'ブックマークを編集',
    addBookmarkTitle: '新規ブックマーク追加',
    urlLabel: 'ウェブサイトURL',
    urlPlaceholder: 'https://github.com または google.com',
    titleLabel: 'タイトル',
    titlePlaceholder: '例: GitHub, Google, ChatGPT',
    autoTitleButton: 'ドメイン名から自動入力',
    categoryLabel: 'カテゴリ',
    newCategoryButton: '新規カテゴリ',
    otherCategory: 'その他',
    tagsLabel: 'タグ (Enterキーで追加)',
    tagsPlaceholder: '例: 開発, ニュース, ショッピング',
    addTagButton: '追加',
    memoLabel: 'メモ / 説明 (任意)',
    memoPlaceholder: 'このサイトに関するメモや説明を入力してください。',
    pinFavoriteCheckbox: '⭐ トップのお気に入り(Favorites)に固定',
    cancel: 'キャンセル',
    saveEditButton: '更新完了',
    saveBookmarkButton: 'ブックマークを保存',

    manageCategoriesTitle: 'カテゴリ管理',
    addCategoryHeading: '新規カテゴリ追加',
    categoryNamePlaceholder: 'カテゴリ名 (例: 金融、デザイン、学習)',
    createCategoryButton: 'カテゴリ作成',
    registeredCategories: '登録済みカテゴリ ({count})',
    deleteCategory: 'カテゴリ削除',
    close: '閉じる',

    exportTab: 'エクスポート',
    importTab: 'インポート',
    exportDescription: '現在登録されている {count}件のブックマークデータをバックアップします。',
    jsonExportTitle: 'JSONバックアップ',
    jsonExportDesc: 'すべてのカテゴリとタグを完全保存',
    htmlExportTitle: 'HTMLブックマークを出力',
    htmlExportDesc: 'Chrome、Safari、Edgeブラウザに対応',
    importDescription: 'JSONバックアップファイルまたはブラウザのHTMLブックマークを取り込みます。',
    clickToSelectFile: 'クリックしてファイルを選択 (.json / .html)',
    dragOrSelectFile: 'ファイルをドラッグまたは選択',
    parsingFile: 'ファイルを解析中...',
    detectedBookmarks: '合計 {count}件のブックマークを検出しました。',
    moreItems: '他 {count}件',
    applyImport: 'インポートを実行',

    toastFavAdded: 'お気に入りに追加しました。',
    toastFavRemoved: 'お気に入りを解除しました。',
    toastCopied: 'URLをクリップボードにコピーしました！',
    toastCopyFailed: 'コピーに失敗しました。',
    toastSaved: 'ブックマークを更新しました。',
    toastAdded: '新規ブックマークを追加しました。',
    confirmDeleteBookmark: 'このブックマークを削除してもよろしいですか？',
    toastDeleted: 'ブックマークを削除しました。',
    confirmBatchDelete: '選択した {count}件のブックマークを削除しますか？',
    toastBatchDeleted: '{count}件のブックマークを削除しました。',
    toastCategoryExists: '既に存在するカテゴリ名です。',
    toastCategoryAdded: '新規カテゴリを追加しました。',
    confirmDeleteCategory: '「{name}」カテゴリを削除しますか？（属するブックマークは「その他」に移動します）',
    toastCategoryDeleted: 'カテゴリを削除しました。',
    toastImportSuccess: '{count}件のブックマークを正常に読み込みました！',
    confirmRestoreDefaults: 'デフォルトのブックマークとカテゴリを復元しますか？',
    toastRestored: 'デフォルトのブックマークを復元しました。',

    noBookmarksFound: 'ブックマークが見つかりません',
    noSearchMatch: '「{query}」に一致する結果がありません。別のキーワードをお試しください。',
    noCategoryMatch: '選択されたカテゴリまたはタグにブックマークがありません。',
    addFirstBookmark: '新規ブックマークを追加',
  },
  zh: {
    appName: '书签管理器',
    appSubtitle: '智能网络书签管理工具',
    searchPlaceholder: '搜索标题、网址、标签或分类...',
    allBookmarks: '所有书签',
    favoritesPinned: '我的收藏',
    categoriesHeader: '分类',
    tagFilter: '标签筛选',
    clearFilter: '清除筛选',
    totalBookmarks: '书签总数',
    totalVisits: '访问次数',
    restoreDefaults: '恢复默认书签',
    newBookmark: '添加书签',
    batchSelect: '批量选择',
    backupAndImport: '备份与导入',
    deleteSelected: ' 项删除',

    sortRecent: '最新',
    sortPopular: '最多访问',
    sortTitle: '按名称 (A-Z)',
    sortOldest: '最早',

    cardView: '网格视图',
    listView: '列表视图',
    speedDialView: '快捷拨号',

    addFavorite: '添加至收藏',
    removeFavorite: '取消收藏',
    visits: '访问 {count}次',
    copyUrl: '复制网址',
    edit: '编辑',
    delete: '删除',
    openInNewTab: '在新标签页中打开',

    editBookmarkTitle: '编辑书签',
    addBookmarkTitle: '添加新书签',
    urlLabel: '网站网址 (URL)',
    urlPlaceholder: 'https://github.com 或 google.com',
    titleLabel: '标题',
    titlePlaceholder: '例如：GitHub, Google, ChatGPT',
    autoTitleButton: '按域名自动填充',
    categoryLabel: '分类',
    newCategoryButton: '新建分类',
    otherCategory: '其他',
    tagsLabel: '标签 (按Enter添加)',
    tagsPlaceholder: '例如：开发, 新闻, 购物',
    addTagButton: '添加',
    memoLabel: '备注 / 说明 (可选)',
    memoPlaceholder: '请输入关于此网站的简短备注或说明。',
    pinFavoriteCheckbox: '⭐ 固定到置顶收藏',
    cancel: '取消',
    saveEditButton: '保存修改',
    saveBookmarkButton: '保存书签',

    manageCategoriesTitle: '分类管理',
    addCategoryHeading: '添加新分类',
    categoryNamePlaceholder: '分类名称 (例如：金融、设计、学习)',
    createCategoryButton: '创建分类',
    registeredCategories: '已注册分类 ({count})',
    deleteCategory: '删除分类',
    close: '关闭',

    exportTab: '导出 (Export)',
    importTab: '导入 (Import)',
    exportDescription: '备份您当前的 {count} 个书签数据或导出至其他浏览器。',
    jsonExportTitle: 'JSON 数据备份',
    jsonExportDesc: '完整保留所有分类和标签',
    htmlExportTitle: '导出 HTML 书签',
    htmlExportDesc: '兼容 Chrome、Safari 和 Edge 浏览器',
    importDescription: '导入现有的 JSON 备份文件或浏览器导出的 HTML 书签。',
    clickToSelectFile: '点击选择文件 (.json / .html)',
    dragOrSelectFile: '拖拽或选择文件',
    parsingFile: '正在解析文件...',
    detectedBookmarks: '检测到共 {count} 个书签。',
    moreItems: '另外 {count} 项',
    applyImport: '导入到我的列表',

    toastFavAdded: '已添加至收藏。',
    toastFavRemoved: '已取消收藏。',
    toastCopied: '网址已复制到剪贴板！',
    toastCopyFailed: '复制网址失败。',
    toastSaved: '书签更新成功。',
    toastAdded: '新书签添加成功。',
    confirmDeleteBookmark: '确定要删除此书签吗？',
    toastDeleted: '书签已删除。',
    confirmBatchDelete: '确定要删除选中的 {count} 个书签吗？',
    toastBatchDeleted: '已删除 {count} 个书签。',
    toastCategoryExists: '该分类名称已存在。',
    toastCategoryAdded: '新分类添加成功。',
    confirmDeleteCategory: '确定要删除“{name}”分类吗？(属于该分类的书签将移至“其他”)',
    toastCategoryDeleted: '分类已删除。',
    toastImportSuccess: '成功导入 {count} 个书签！',
    confirmRestoreDefaults: '确定要恢复默认的示例书签和分类吗？',
    toastRestored: '已恢复默认书签。',

    noBookmarksFound: '未找到相关书签',
    noSearchMatch: '未找到与“{query}”匹配的结果。请尝试其他搜索词。',
    noCategoryMatch: '所选分类或标签中暂无书签。',
    addFirstBookmark: '添加新书签',
  },
};

export const LANGUAGE_OPTIONS: { code: Language; name: string; flag: string }[] = [
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
];
