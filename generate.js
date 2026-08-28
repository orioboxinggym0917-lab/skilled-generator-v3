const { parseArgs } = require('node:util')
const fs = require('fs')
const path = require('path')
const generateSkillMd = require('./skillmd-generator')

function printUsage() {
    console.log(`
使い方:
  node generate.js <スキル名> "<説明文>" [オプション]

引数:
  スキル名        小文字とハイフンのみ（例: csv-summary）
  説明文          Claudeがいつ使うべきか判断するための説明文

オプション:
  --argument-hint <文字列>       スキル呼び出し時に期待する引数のヒント
  --disable-model-invocation     Claudeによる自動発動を禁止する（/コマンド専用にする場合）
  --allowed-tools <文字列>       事前に許可するツール（例: "Read,Bash"）
  --license <文字列>             ライセンス表記（例: MIT）
  --scaffold                     scripts/・references/フォルダも同時に作成する
  -h, --help                     この使い方を表示する

例:
  node generate.js csv-summary "CSVファイルを読み込み、集計する" --allowed-tools "Read,Bash" --scaffold
`)
}

const { values, positionals } = parseArgs({
    options: {
        'argument-hint': { type: 'string' },
        'disable-model-invocation': { type: 'boolean' },
        'allowed-tools': { type: 'string' },
        'license': { type: 'string' },
        'scaffold': { type: 'boolean' },
        'help': { type: 'boolean', short: 'h' },
    },
    allowPositionals: true,
})

if (values.help) {
  printUsage()
  process.exit(0)
}

const [name, description] = positionals

if (!name || !description) {
  console.error('エラー：スキル名と説明文は必須です。\n')
  printUsage()
  process.exit(1)
}

if (!/^[a-z0-9-]+$/.test(name)) {
  console.error(`エラー:"${name}"は不正な形式です。スキル名は小文字の英数字とハイフンのみ使用できます（例:csv-summary）。`)
  process.exit(1)
}

const content = generateSkillMd({
  name,
  description,
  argumentHint: values['argument-hint'],
  disableModelInvocation: values['disable-model-invocation'],
  allowedTools: values['allowed-tools'],
  license: values.license,
})

const skillDir = path.join(__dirname, name)
fs.mkdirSync(skillDir, {recursive: true})

const filePath = path.join(skillDir, 'SKILL.md')
fs.writeFileSync(filePath, content)
console.log(`${filePath}を作成しました`)

if (values.scaffold) {
  const scriptsDir = path.join(skillDir, 'scripts')
  const referencesDir = path.join(skillDir, 'references')
  fs.mkdirSync(scriptsDir, { recursive: true })
  fs.mkdirSync(referencesDir, { recursive: true })
  fs.writeFileSync(path.join(scriptsDir, '.gitkeep'), '')
  fs.writeFileSync(path.join(referencesDir, '.gitkeep'), '')
  console.log(`${scriptsDir}を作成しました。`)
  console.log(`${referencesDir}を作成しました。`)
}