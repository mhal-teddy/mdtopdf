# Markdown & LaTeX Converter

Markdown ファイルを読み込み、数式（LaTeX）を美しくレンダリングして、プロフェッショナルな品質の PDF として書き出すための Web アプリケーションです。

Next.js 15+ と Tailwind CSS v4、そして高速な数式レンダリングエンジン KaTeX を採用しています。

## 🌟 特徴

- 高速レンダリング: MathJax よりも高速な KaTeX を使用し、複雑な数式も瞬時に表示します。
- 高品質 PDF 出力: ブラウザのベクター印刷エンジンを利用するため、PDF 内の数式は拡大してもぼやけません（論文品質）。
- プライバシー重視: ファイルの解析はすべてユーザーのブラウザ上で行われます。サーバーにドキュメントがアップロードされることはありません。
- レスポンシブデザイン: Tailwind CSS v4 と Lucide-React アイコンによる、モダンで直感的な操作感。
- 自動最適化: 長い数式が PDF の端で切れないよう、CSS による自動リサイズ機能を搭載。

## 🛠 技術スタック
- Framework: Next.js 15 (App Router)
- Styling: Tailwind CSS v4
- Markdown: react-markdown
- LaTeX Rendering: KaTeX (via rehype-katex)
- Icons: Lucide React

## 🚀 セットアップ
1. 依存関係のインストール
```bash
npm install
```

2. 必要パッケージの確認

以下の主要パッケージがインストールされていることを確認してください。

```bash
npm install react-markdown remark-math rehype-katex katex lucide-react @tailwindcss/typography
```

3. 開発サーバーの起動
```bash
npm run dev
```

ブラウザで http://localhost:3000 を開きます。

## 📖 使い方

1. Markdown の作成:
ローカルで .md ファイルを作成します。数式は `$E=mc^2$`（インライン）または `$$ ... $$`（ブロック）の形式で記述します。

2. アップロード:
ヘッダーの「ファイルをアップロード」ボタンから .md ファイルを選択します。

3. プレビュー:
画面上のプレビューを確認します。

4. PDF 保存:
「PDF として保存」ボタンをクリックします。

5. 印刷設定:
印刷ダイアログが表示されたら、以下の設定を行うとより綺麗に仕上がります：
  - 送信先: 「PDF として保存」を選択。
  - 詳細設定 > ヘッダーとフッター: チェックを外す（URL や日付を消すため）。

## 📝 Markdown 記述サンプル
```markdown
# 量子力学の基礎

シュレーディンガー方程式は次のように記述されます。

$$
i\hbar\frac{\partial}{\partial t}\Psi(\mathbf{r},t) = \left [ -\frac{\hbar^2}{2m}\nabla^2 + V(\mathbf{r},t) \right ] \Psi(\mathbf{r},t)
$$

長い数式を改行したい場合は `aligned` 環境を使用します。

$$
\begin{aligned}
(a+b)^n &= \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k \\
&= a^n + na^{n-1}b + \dots + b^n
\end{aligned}
$$
```
