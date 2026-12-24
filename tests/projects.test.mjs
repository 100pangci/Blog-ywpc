// Run after npm run docs:build, with Node 24 (the Pages build version).
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { test } from 'node:test'
import { featuredProjects, projects } from '../docs/.vitepress/theme/projects.ts'

const dist = new URL('../docs/.vitepress/dist/', import.meta.url)
const read = path => readFileSync(new URL(path, dist), 'utf8')

test('project links and search anchors are unique', () => {
  assert.equal(new Set(projects.map(p => p.repo)).size, projects.length)
  assert.equal(new Set(projects.map(p => p.name.toLowerCase())).size, projects.length)
  for (const p of projects) {
    assert.match(p.name, /^[a-zA-Z0-9_.-]+$/)
    assert.match(p.repo, /^[\w.-]+\/[\w.-]+$/)
  }
})

for (const locale of ['zh', 'en', 'ja']) {
  test(locale + ' renders the project collection without client-side JavaScript', () => {
    const gallery = read(locale + '/gallery/index.html')
    const home = read(locale + '/index.html')
    const about = read(locale + '/about.html')
    assert.doesNotMatch(gallery, /picsum\.photos/)
    assert.equal(gallery.match(/class="project-card"/g)?.length, projects.length)
    assert.equal(home.match(/class="project-card"/g)?.length, featuredProjects.length)

    for (const p of projects) {
      const link = 'href="https://github.com/' + p.repo + '"'
      assert.ok(p.description[locale]?.trim(), p.name)
      assert.ok(gallery.includes(link), p.repo)
      assert.ok(gallery.includes('id="' + p.name.toLowerCase() + '"'), p.name)
      if (featuredProjects.includes(p)) {
        assert.ok(home.includes(link), p.repo)
        assert.ok(about.includes(link), p.repo)
      }
      if (p.screenshot) {
        const path = 'images/projects/' + p.screenshot.file
        assert.ok(p.screenshot.caption[locale]?.trim(), path)
        assert.ok(gallery.includes('src="/Blog-ywpc/' + path + '"'), path)
        assert.ok(statSync(new URL(path, dist)).size > 0, path)
      }
    }
  })
}
