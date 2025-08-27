# ポモドーロタイマーWebアプリ アーキテクチャ案

## 1. 概要

本アプリはFlask（Python）をバックエンド、HTML/CSS/JavaScriptをフロントエンドとしたWebベースのポモドーロタイマーです。タイマーUI・進捗管理はフロントエンドで、進捗保存・取得APIはFlaskで実装します。

---

## 2. ディレクトリ構成例

```
/workspaces/2025-Github-Copilot-Workshop-Python/
├── app.py                # Flaskアプリ本体
├── templates/
│   └── index.html        # メイン画面
├── static/
│   ├── css/
│   │   └── style.css     # デザイン
│   └── js/
│       └── timer.js      # タイマー・進捗管理
├── data/
│   └── progress.json     # 進捗データ（DBでも可）
└── tests/                # テストコード
    ├── test_app.py       # Flask API用
    └── test_timer.js     # JSロジック用
```

---

## 3. アーキテクチャ詳細

### フロントエンド
- **index.html**: タイマーUI、進捗表示、開始/リセットボタン
- **style.css**: 添付UIモックのようなモダンなデザイン
- **timer.js**: タイマーのカウントダウン・円グラフアニメーション、ボタン操作、進捗データの取得・送信（fetchでAPI呼び出し）

### バックエンド（Flask）
- **app.py**:
  - `/` : メイン画面（index.htmlを返す）
  - `/api/progress` : 進捗データの取得・保存（GET/POST）
  - 必要に応じてセッション管理やユーザー識別
  - 静的ファイル（HTML/CSS/JS）の配信
- **データ保存**: シンプルな場合はJSONファイル、複数ユーザーや拡張性重視ならDB（SQLite等）

---

## 4. ユニットテスト容易性のための工夫

- ロジック（タイマー・進捗計算等）とUI/副作用を分離
- FlaskのAPIはRESTfulにし、テストクライアントで自動テスト可能に
- テスト用データストア（JSONやインメモリDB）を切り替えられる設計
- JavaScriptのロジックは純粋関数化し、Jest等で単体テスト可能に
- テストディレクトリ（/tests）を設置し、CI/CDで自動テスト実行

---

## 5. 実装ポイント

- タイマーの正確性はJSのsetIntervalで十分（厳密な検証が必要ならWeb Workerも検討）
- 円グラフアニメーションはSVG＋JSまたはCanvasで実装
- レスポンシブデザインでスマホ対応も考慮

---

## 6. まとめ

- タイマーUI・進捗管理はフロントエンド（JS）で
- 進捗保存・取得APIはFlaskで
- データ保存はJSONまたはDB
- ロジックとUI/副作用の分離、DI設計、テスト容易性を重視
- テストディレクトリ・自動化も推奨

この構成で、シンプルかつ拡張・保守・テストしやすいWebアプリを目指します。
