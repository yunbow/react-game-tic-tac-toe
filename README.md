# マルバツゲーム (TypeScript + React + Storybook)

React 18とTypeScriptで構築されたマルバツゲーム（三目並べ）アプリケーションです。機能別のモジュラーアーキテクチャを採用しています。

## デモプレイ
https://yunbow.github.io/react-game-tic-tac-toe/demo/

## 主要機能

### 操作方法
- **セルクリック**: マスに○または×を配置
- **リスタートボタン**: 新しいゲームを開始

### ゲーム機能
- プレイヤー交代制（○と×）
- 勝利判定（縦・横・斜め）
- 引き分け判定
- ゲームリスタート機能
- 勝利ラインのハイライト表示

## 技術スタック

- **React 18** - UIライブラリ
- **TypeScript** - プログラミング言語
- **Storybook 7** - コンポーネント開発・ドキュメント
- **CSS Modules** - スタイリング
- **Vite** - ビルドツール

## プロジェクト構造

```
src/
├── features/                      # 機能別モジュール
│   └── tic-tac-toe/               # マルバツゲーム機能
│       ├── components/            # 機能専用コンポーネント
│       │   ├── GameBoard/         # ゲームボード
│       │   └── StatusDisplay/     # ステータス表示
│       ├── TicTacToeGame/         # 機能ルートコンポーネント
│       ├── useTicTacToe.ts        # ゲームロジックフック
│       └── types.ts               # 機能固有の型定義
├── components/                    # 共通UIコンポーネント
│   ├── Button/                    # 操作ボタン
│   └── Cell/                      # ゲームセル
├── stories/                       # Storybook用ストーリー
├── App.tsx                        # メインアプリ
└── main.tsx                       # エントリーポイント
```

## スクリプト

```bash
# セットアップ
npm install

# 開発サーバー起動
npm run dev

# ビルド
npm run build

# プレビュー
npm run preview

# Storybook起動
npm run storybook

# Storybook ビルド
npm run build-storybook
```

## ライセンス

MIT License