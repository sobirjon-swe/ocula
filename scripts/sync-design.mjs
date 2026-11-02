import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = fileURLToPath(new URL('../', import.meta.url))
const source = await readFile(resolve(root, 'design/prism.css'), 'utf8')
const outputs = ['admin/src/styles/prism.css', 'customer/src/styles/prism.css', 'landing/app/prism.css']
for (const output of outputs) {
    const path = resolve(root, output)
    if (process.argv.includes('--check')) {
        const current = await readFile(path, 'utf8').catch(() => '')
        if (current.replaceAll('\r\n', '\n') !== source.replaceAll('\r\n', '\n')) {
            throw new Error(output + ' differs from the shared theme. Run npm run design:sync.')
        }
    } else {
        await mkdir(dirname(path), { recursive: true })
        await writeFile(path, source)
    }
}
console.log(process.argv.includes('--check') ? 'All three applications share the canonical theme.' : 'Shared theme synchronized to all three applications.')
