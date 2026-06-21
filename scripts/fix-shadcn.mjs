// scripts/fix-shadcn.mjs
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs"
import { join } from "node:path"

const UI_DIR = "./app/shared/components/ui"

const PATTERNS = [
  // Pattern 1: interface extends — thêm @vue-ignore
  {
    name: "interface extends",
    regex: /interface\s+(\w+)\s+extends\s+(?!\/\*\s*@vue-ignore\s*\*\/)(\w+)/g,
    replacement: "interface $1 extends /* @vue-ignore */ $2"
  }
]

let fixedCount = 0
let scanCount = 0
const fixedFiles = []

function walkDir(dir) {
  const files = readdirSync(dir)
  for (const file of files) {
    const fullPath = join(dir, file)
    const stat = statSync(fullPath)
    if (stat.isDirectory()) {
      walkDir(fullPath)
    } else if (file.endsWith(".vue")) {
      scanCount++
      fixFile(fullPath)
    }
  }
}

function fixFile(filePath) {
  let content = readFileSync(filePath, "utf-8")
  let modified = false

  for (const pattern of PATTERNS) {
    pattern.regex.lastIndex = 0
    if (pattern.regex.test(content)) {
      pattern.regex.lastIndex = 0
      content = content.replace(pattern.regex, pattern.replacement)
      modified = true
    }
  }

  if (modified) {
    writeFileSync(filePath, content, "utf-8")
    fixedFiles.push(filePath.replace(/\\/g, "/"))
    fixedCount++
  }
}

console.log("🔍 Scanning shadcn components in", UI_DIR, "\n")

try {
  walkDir(UI_DIR)
  console.log(`📊 Scanned: ${scanCount} files`)
  console.log(`✨ Fixed: ${fixedCount} files\n`)

  if (fixedFiles.length > 0) {
    console.log("Fixed files:")
    fixedFiles.forEach((f) => console.log(`  ✓ ${f}`))
    console.log("\n⚠️  IMPORTANT:")
    console.log("   Some Primitive props (like `as`, `asChild`) may need to be")
    console.log("   declared manually in the Props interface to avoid runtime warnings.")
    console.log("   See: https://www.shadcn-vue.com/docs/components")
  } else {
    console.log("✅ All files are already fixed!")
  }
} catch (err) {
  console.error("❌ Error:", err.message)
  process.exit(1)
}
