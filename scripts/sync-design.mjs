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


// App-local public font copies keep production Docker build boundaries unchanged.
const fontFiles = ['manrope-latin.woff2', 'manrope-latin-ext.woff2', 'manrope-cyrillic.woff2', 'manrope-cyrillic-ext.woff2', 'OFL.txt']
for (const app of ['admin', 'customer', 'landing']) {
    for (const file of fontFiles) {
        const original = await readFile(resolve(root, 'design/fonts', file))
        const target = resolve(root, app, 'public/fonts', file)
        if (process.argv.includes('--check')) {
            const current = await readFile(target).catch(() => null)
            if (!current?.equals(original)) throw new Error(target + ' differs from canonical font. Run npm run design:sync.')
        } else {
            await mkdir(dirname(target), { recursive: true })
            await writeFile(target, original)
        }
    }
}
console.log(process.argv.includes('--check') ? 'All three applications share the canonical theme.' : 'Shared theme synchronized to all three applications.')
