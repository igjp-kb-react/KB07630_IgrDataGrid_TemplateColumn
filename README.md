# IgrDataGrid – テンプレート機能を利用してセルに任意のユーザーコントロールを配置する

IgrDataGrid で、テンプレート列を使って、セルに任意のユーザーコントロール (ここではボタン) を配置するサンプルです。
`IgrTemplateColumn` の `cellUpdating` イベントで、セルの `content` に HTML 要素を追加すると、セルに好きなコントロールを埋め込めます。このサンプルでは、行のデータを表示する 2 つのボタンを配置しています。

詳しい解説は、KB 記事「[IgrDataGrid – テンプレート機能を利用してセルに任意のユーザーコントロールを配置する](https://kb.jp.infragistics.com/?p=7630)」を参照してください。

## ポイント

- [src/App.tsx](src/App.tsx): `onTemplateCellUpdating` で、`IgrTemplateColumn` のセルにボタンを生成し、`cellUpdating` に指定しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm install
npm start
```

このサンプルは、作成時点の版 (IgrDataGrid) のまま保存してあります。

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
