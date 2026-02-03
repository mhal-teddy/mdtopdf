"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";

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

    // ファイル形式のチェック（簡易版）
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
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-3xl mx-auto mb-8 p-6 bg-white rounded-xl shadow-sm border border-gray-200 print:hidden">
        <h1 className="text-2xl font-bold mb-4">Markdown & MathJax PDF</h1>
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <input type="file" accept=".md" onChange={handleFileUpload} className="..." />
          <button 
            onClick={() => window.print()} 
            disabled={!markdown} 
            className="px-6 py-2 bg-blue-600 text-white rounded-full"
          >
            PDFとして保存
          </button>
        </div>
      </div>

      <article className="max-w-3xl mx-auto bg-white p-8 shadow-md print:shadow-none print:p-0">
        {markdown ? (
          <MarkdownPreview markdown={markdown} />
        ) : (
          <p className="text-center text-gray-400 py-20">ファイルを選択してください</p>
        )}
      </article>
    </div>
  );
}