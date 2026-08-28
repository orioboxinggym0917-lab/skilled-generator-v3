# SKILL.md Generator (v2)

Claude Code用のSKILL.mdファイルを、コマンドラインから生成する実務レベルのCLIツールです。
Node標準の`util.parseArgs()`によるオプション解析、バリデーション、公式skill-creator準拠のフォルダ雛形生成に対応しています。

## できること

- `generate.js`：スキル名・説明文からSKILL.mdを生成。主要なフロントマター項目（argument-hint / disable-model-invocation / allowed-tools / license）をオプション指定可能
- `--scaffold`オプションで、`scripts/`・`references/`フォルダも同時に作成（公式skill-creatorの構成に準拠）
- 不正なスキル名（小文字・ハイフン以外を含む形式）や引数不足はエラーメッセージで検出
- `--help` / `-h`で使い方を表示

## 使い方

```bash
node generate.js <スキル名> "<説明文>" [オプション]
```

### オプション一覧

| オプション | 説明 |
|---|---|
| `--argument-hint <文字列>` | スキル呼び出し時に期待する引数のヒント |
| `--disable-model-invocation` | Claudeによる自動発動を禁止（`/コマンド`専用にする場合） |
| `--allowed-tools <文字列>` | 事前に許可するツール（例: `"Read,Bash"`） |
| `--license <文字列>` | ライセンス表記（例: `MIT`） |
| `--scaffold` | `scripts/`・`references/`フォルダも同時に作成 |
| `-h`, `--help` | 使い方を表示 |

### 例

```bash
node generate.js csv-summary "csvファイルを読み込み、集計する" \
  --allowed-tools "Read,Bash" \
  --license MIT \
  --scaffold
```

生成される`csv-summary/SKILL.md`：

```markdown
---
name: csv-summary
description: csvファイルを読み込み、集計する
allowed-tools: Read,Bash
license: MIT
---

# csv-summary

csvファイルを読み込み、集計する
```

あわせて`csv-summary/scripts/`・`csv-summary/references/`フォルダも作成されます。

## 技術的なポイント

- Node標準の[`util.parseArgs()`](https://nodejs.org/api/util.html#utilparseargsconfig)によるオプション解析（Node 20以降で安定・外部ライブラリ不要）
- 正規表現によるスキル名バリデーション（Claude Code公式仕様：小文字英数字とハイフンのみ）
- オブジェクト引数（`{ name, description, ... }`）による、項目追加に強い関数設計
- `fs.mkdirSync(path, { recursive: true })`によるフォルダ自動作成
- Claude Code公式のSKILL.md仕様（[code.claude.com/docs/en/skills](https://code.claude.com/docs/en/skills)）、および[Anthropic公式skill-creator](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md)のフォルダ構成（`scripts/`・`references/`）に準拠

## 開発環境

- Node.js 20以上（`util.parseArgs()`の安定版を利用するため）
