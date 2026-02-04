# 使い方
``` npm run start ``` をターミナルで実行

``` http://localhost:8080/ ``` にアクセス


# ファイル構成

## node_modules
Blockly のライブラリ

## package-lock.json
Blockly に関する依存関係

## package.json
ブラウザに関する依存関係

## webpack.config.js
ブラウザに関する依存関係

## src
実装した学習環境に関するファイル

# /src 以下のファイル

## blocks
定義したブロックを登録

## generators
定義したジェネレータを登録

## toolbox.js
ツールボックスを作成

## selialization.js
ワークスペースの保存・読み込みの定義

## index.html
最初に開くブラウザの html ファイル

## index.js
index.html を動的に変更する js ファイル

## favicon.ico
ブラウザに表示するアイコン

## model
定義したブロックのモデル

## style
色や CSS などの静的な情報

## logic
定義した各ブロックの実装

## buttonLogic
ブラウザ上でプログラム表記のまま逐次実行するための実装