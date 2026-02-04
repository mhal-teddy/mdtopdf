"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { FileSearch, Printer, Upload } from "lucide-react";

// Math関係のコンポーネントをSSR無効で動的インポート
const MarkdownPreview = dynamic(() => import("@/components/MarkdownPreview"), {
  ssr: false,
  loading: () => <p className="text-center py-20">読み込み中...</p>,
});

export default function MathPdfGenerator() {
  const [markdown, setMarkdown] = useState<string>("");

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith(".md") && file.type !== "text/markdown") {
      alert("Markdownファイル (.md) を選択してください。PDFファイルは読み込めません。");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setMarkdown(event.target?.result as string);
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - 印刷時には非表示 */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm print:hidden">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <FileSearch className="text-white w-5 h-5" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold text-gray-900 leading-none">Markdown & LaTeX Converter</h1>
            <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider mt-1">Professional PDF Export</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* Upload Button */}
          <label className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700">
            <Upload className="w-4 h-4" />
            <span className="hidden md:inline">ファイルをアップロード</span>
            <input 
              type="file" 
              accept=".md" 
              onChange={handleFileUpload} 
              className="hidden" 
            />
          </label>

          {/* Print Button */}
          <button
            onClick={() => window.print()}
            disabled={!markdown}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-sm font-medium shadow-sm shadow-blue-200"
          >
            <Printer className="w-4 h-4" />
            <span className="hidden md:inline">PDFとして保存</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 sm:p-8">
        <article className="max-w-3xl mx-auto bg-white p-8 sm:p-12 shadow-md ring-1 ring-gray-200 print:shadow-none print:ring-0 print:p-0 min-h-[29.7cm]">
          {markdown ? (
            <MarkdownPreview markdown={markdown} />
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-gray-400">
              <Upload className="w-12 h-12 mb-4 opacity-20" />
              <p className="text-lg font-medium">Markdownファイルをアップロードしてください</p>
              <p className="text-sm mt-1">数式（$E=mc^2$など）も自動でレンダリングされます</p>
            </div>
          )}
        </article>
      </main>
    </div>
  );
}