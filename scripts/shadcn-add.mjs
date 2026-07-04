import { execSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

const components = process.argv.slice(2)

if (!components.length) {
  console.log("Usage: pnpm shadcn:add <component1> <component2> ...")
  console.log("Example: pnpm shadcn:add button input dialog sheet")
  process.exit(1)
}

console.log(`\n📦 Installing: ${components.join(", ")}...\n`)

try {
  execSync(`npx shadcn-vue@latest add ${components.join(" ")}`, {
    stdio: "inherit"
  })
} catch {
  console.error("❌ shadcn-vue CLI failed")
  process.exit(1)
}

// ✅ SỬA: đường dẫn đúng theo config của bạn
const rootDir = path.resolve("app/shared/components/ui")

function walk(dir) {
  if (!fs.existsSync(dir)) return

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name)

    if (entry.isDirectory()) {
      walk(fullPath)
      continue
    }

    if (!entry.isFile() || !fullPath.endsWith(".vue")) continue

    let content = fs.readFileSync(fullPath, "utf8")
    const original = content

    // ✅ SỬA: dùng CÙNG pattern với fix-shadcn.mjs (thêm @vue-ignore)
    content = content.replace(/interface\s+(\w+)\s+extends\s+(?!\/\*\s*@vue-ignore\s*\*\/)(\w+)/g, "interface $1 extends /* @vue-ignore */ $2")

    if (content !== original) {
      fs.writeFileSync(fullPath, content, "utf8")
      console.log(`  ✅ patched: ${path.relative(process.cwd(), fullPath)}`)
    }
  }
}

console.log("\n🔧 Patching components...\n")
walk(rootDir)
console.log("\n✨ Done!\n")
