import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sources = [
    "src/i18n/dictionaries/ja.ts",
    ...readdirSync("src/data").filter((f) => f.endsWith(".ts")).map((f) => join("src/data", f)),
]
const output = "src/fonts/noto-sans-jp-subset.woff2"

const japanese = /[　-ヿ㐀-鿿豈-﫿＀-￯]/gu

const chars = new Set()
for (const file of sources) {
    for (const char of readFileSync(file, "utf8").match(japanese) ?? []) chars.add(char)
}
const text = [...chars].sort().join("")
console.log(`${chars.size} caractères japonais trouvés`)

const cssUrl = `https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400..900&text=${encodeURIComponent(text)}`
const headers = { "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36" }

const css = await (await fetch(cssUrl, { headers })).text()
const fontUrl = css.match(/url\((https:[^)]+)\)/)?.[1]
if (!fontUrl) throw new Error(`Pas d'URL de police dans la réponse de Google Fonts :\n${css}`)

const font = Buffer.from(await (await fetch(fontUrl, { headers })).arrayBuffer())
writeFileSync(output, font)
console.log(`${output} écrit (${(font.length / 1024).toFixed(1)} Ko)`)
