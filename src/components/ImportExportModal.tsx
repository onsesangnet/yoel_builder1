import React, { useState } from 'react';
import { Bookmark, Category } from '../types';
import { Translations } from '../utils/i18n';
import {
  exportBookmarksToJSON,
  exportBookmarksToHTML,
  parseImportFile,
} from '../utils/storage';
import { X, Download, Upload, FileJson, FileCode, CheckCircle, AlertTriangle } from 'lucide-react';

interface ImportExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarks: Bookmark[];
  categories: Category[];
  onImportComplete: (data: { bookmarks: Bookmark[]; categories?: Category[] }) => void;
  t?: Translations;
}

export const ImportExportModal: React.FC<ImportExportModalProps> = ({
  isOpen,
  onClose,
  bookmarks,
  categories,
  onImportComplete,
  t,
}) => {
  const [activeTab, setActiveTab] = useState<'export' | 'import'>('export');
  const [file, setFile] = useState<File | null>(null);
  const [isParsing, setIsParsing] = useState(false);
  const [importedPreview, setImportedPreview] = useState<Bookmark[] | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setErrorMsg('');
    setIsParsing(true);

    try {
      const result = await parseImportFile(selected);
      if (result.bookmarks && result.bookmarks.length > 0) {
        setImportedPreview(result.bookmarks);
      } else {
        setErrorMsg('파일에서 즐겨찾기를 찾을 수 없거나 올바르지 않은 형식입니다.');
        setImportedPreview(null);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('파일 읽기 오류가 발생했습니다.');
      setImportedPreview(null);
    } finally {
      setIsParsing(false);
    }
  };

  const handleConfirmImport = () => {
    if (!importedPreview || importedPreview.length === 0) return;
    onImportComplete({ bookmarks: importedPreview });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Header Tabs */}
        <div className="flex items-center justify-between px-6 pt-4 pb-2 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('export')}
              className={`px-3 py-1.5 text-sm font-bold rounded-xl transition-colors ${
                activeTab === 'export'
                  ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
              }`}
            >
              <Download className="w-4 h-4 inline mr-1.5" />
              {t ? t.exportTab : '내보내기 (Export)'}
            </button>
            <button
              onClick={() => setActiveTab('import')}
              className={`px-3 py-1.5 text-sm font-bold rounded-xl transition-colors ${
                activeTab === 'import'
                  ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
              }`}
            >
              <Upload className="w-4 h-4 inline mr-1.5" />
              {t ? t.importTab : '가져오기 (Import)'}
            </button>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'export' ? (
            <div className="space-y-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t
                  ? t.exportDescription.replace('{count}', String(bookmarks.length))
                  : `현재 등록된 ${bookmarks.length}개의 즐겨찾기 데이터를 백업하거나 다른 브라우저로 내보낼 수 있습니다.`}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => exportBookmarksToJSON(bookmarks, categories)}
                  className="flex flex-col items-center justify-center p-5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 rounded-2xl transition-all group text-center"
                >
                  <FileJson className="w-8 h-8 text-indigo-600 dark:text-indigo-400 mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                    {t ? t.jsonExportTitle : 'JSON 데이터 백업'}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {t ? t.jsonExportDesc : '모든 카테고리 & 태그 완벽 보존'}
                  </span>
                </button>

                <button
                  onClick={() => exportBookmarksToHTML(bookmarks)}
                  className="flex flex-col items-center justify-center p-5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 rounded-2xl transition-all group text-center"
                >
                  <FileCode className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                    {t ? t.htmlExportTitle : 'HTML 북마크 내보내기'}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {t ? t.htmlExportDesc : 'Chrome, Safari, Edge 브라우저 호환'}
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t ? t.importDescription : '기존 백업 파일(.json) 또는 웹 브라우저에서 내보낸 북마크 파일(.html)을 불러옵니다.'}
              </p>

              <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 rounded-2xl p-6 text-center bg-slate-50/50 dark:bg-slate-800/30 transition-colors">
                <input
                  type="file"
                  accept=".json,.html,.htm"
                  onChange={handleFileChange}
                  className="hidden"
                  id="importFileInput"
                />
                <label
                  htmlFor="importFileInput"
                  className="cursor-pointer flex flex-col items-center justify-center"
                >
                  <Upload className="w-8 h-8 text-indigo-500 mb-2 animate-bounce" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {t ? t.clickToSelectFile : '클릭하여 파일 선택 (.json / .html)'}
                  </span>
                  <span className="text-[11px] text-slate-400 mt-1">
                    {file ? file.name : (t ? t.dragOrSelectFile : '파일을 드래그하거나 선택하세요')}
                  </span>
                </label>
              </div>

              {isParsing && (
                <div className="text-xs text-indigo-600 dark:text-indigo-400 font-medium text-center">
                  {t ? t.parsingFile : '파일을 분석하는 중입니다...'}
                </div>
              )}

              {errorMsg && (
                <div className="flex items-center gap-2 text-xs text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 p-3 rounded-xl border border-rose-200 dark:border-rose-800">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {importedPreview && (
                <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl">
                  <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-200 text-xs font-bold mb-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{t ? t.detectedBookmarks.replace('{count}', String(importedPreview.length)) : `총 ${importedPreview.length}개의 즐겨찾기를 감지했습니다.`}</span>
                  </div>
                  <div className="text-[11px] text-emerald-700 dark:text-emerald-300 max-h-28 overflow-y-auto space-y-1 pl-1">
                    {importedPreview.slice(0, 5).map((item, idx) => (
                      <div key={idx} className="truncate">
                        • {item.title} ({item.url})
                      </div>
                    ))}
                    {importedPreview.length > 5 && (
                      <div className="font-semibold pt-1">
                        ... {t ? t.moreItems.replace('{count}', String(importedPreview.length - 5)) : `외 ${importedPreview.length - 5}개 항목`}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={handleConfirmImport}
                    className="w-full mt-3 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors shadow-xs"
                  >
                    {t ? t.applyImport : '내 목록에 가져오기 적용'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
