// SPDX-License-Identifier: AGPL-3.0-or-later
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { zipSync } from 'fflate'
import { entries } from 'tar'
import { parse } from 'yaml'

const root = join(import.meta.dirname, '..')
const dist = join(root, 'dist')
const json = (data) => Buffer.from(JSON.stringify(data, null, 2) + '\n')
const digest = (data) => createHash('sha256').update(data).digest('hex')
const zip = (files) =>
  zipSync(
    Object.fromEntries(
      Object.keys(files)
        .sort()
        .map((key) => [key, files[key]]),
    ),
    {
      level: 6,
      mtime: new Date(2000, 0, 1),
    },
  )
mkdirSync(dist, { recursive: true })
if (
  !lstatSync(dist).isDirectory() ||
  readdirSync(dist).some((file) => !lstatSync(join(dist, file)).isFile())
) {
  throw Error('Use a local dist directory containing only regular files.')
}

// Package once. All other formats use the exact files from the npm archive.
const [pack] = JSON.parse(
  execFileSync(
    process.execPath,
    [process.env.npm_execpath, 'pack', '--ignore-scripts', '--json', '--pack-destination', dist],
    { cwd: root, encoding: 'utf8', windowsHide: true },
  ),
)
const tarball = readFileSync(join(dist, pack.filename))
const files = {}
for await (const entry of entries(tarball)) {
  const path = entry.path.slice('package/'.length)
  if (entry.type !== 'File' || !entry.path.startsWith('package/') || path.split('/').includes('..')) {
    throw Error(`Unexpected archive entry ${entry.path}`)
  }
  files[path] = Buffer.from(await entry.bytes())
}

const { name, version, description, author, license, keywords } = JSON.parse(files['package.json'])
const artifacts = new Map([[pack.filename, tarball]])
const skills = []
for (const path of Object.keys(files).filter((file) => /^skills\/[^/]+\/SKILL\.md$/.test(file))) {
  const id = path.split('/')[1]
  const header = parse(files[path].toString('utf8').split(/^---\r?$/m)[1])
  const edition = header.metadata.version
  if (id !== header.name || !/^[a-z0-9-]+$/.test(id) || !/^\d+\.\d+\.\d+$/.test(edition)) {
    throw Error(`Invalid skill name or version in ${path}`)
  }
  const contents = {}
  for (const [file, data] of Object.entries(files)) {
    if (file.startsWith(`skills/${id}/`)) contents[file.slice('skills/'.length)] = data
  }
  skills.push({ name: id, version: edition })
  artifacts.set(`${id}-v${edition}.zip`, zip(contents))
}
if (!skills.length) throw Error('The npm archive contains no skills.')

// Register a dedicated plugin directory so hosts cannot copy the source checkout.
const catalog = 'ygo-skills-marketplace'
const plugin = { name: 'ygo-duel', version, description, author, license, keywords }
const dir = `plugins/${plugin.name}`
const source = `./${dir}`
const marketplace = {
  [`${catalog}/.agents/plugins/marketplace.json`]: json({
    name,
    interface: { displayName: 'YGO Skills' },
    plugins: [
      {
        name: plugin.name,
        source: { source: 'local', path: source },
        policy: { installation: 'AVAILABLE', authentication: 'ON_INSTALL' },
        category: 'Productivity',
      },
    ],
  }),
  [`${catalog}/.claude-plugin/marketplace.json`]: json({
    name,
    description,
    owner: { name: author.name },
    plugins: [{ name: plugin.name, source, description, version }],
  }),
  [`${catalog}/${dir}/plugin.json`]: json({
    $schema: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json',
    ...plugin,
  }),
  [`${catalog}/${dir}/.claude-plugin/plugin.json`]: json(plugin),
}
for (const [path, data] of Object.entries(files)) {
  if (path !== 'package.json') marketplace[`${catalog}/${dir}/${path}`] = data
}
artifacts.set(`${catalog}-v${version}.zip`, zip(marketplace))

const manifest = [...artifacts].map(([name, data]) => ({ name, bytes: data.length, sha256: digest(data) }))
artifacts.set('manifest.json', json({ package: name, version, license, skills, artifacts: manifest }))
const checksums = [...artifacts].map(([file, data]) => `${digest(data)}  ${file}\n`).join('')
artifacts.set('SHA256SUMS', Buffer.from(checksums))
for (const [file, data] of artifacts) {
  if (file !== pack.filename) writeFileSync(join(dist, file), data)
  console.log(file)
}
