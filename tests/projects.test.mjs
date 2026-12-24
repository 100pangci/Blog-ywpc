// Run after npm run docs:build, with Node 24 (the Pages build version).
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { test } from 'node:test'
import { featuredProjects, projects } from '../docs/.vitepress/theme/projects.ts'

const dist = new URL('../docs/.vitepress/dist/', import.meta.url)
const read = path => readFileSync(new URL(path, dist), 'utf8')
const reposIn = html => Array.from(html.matchAll(/href="https:\/\/github\.com\/([\w.-]+\/[\w.-]+)"/g), m => m[1]).sort()
const expected = projects.map(p => p.repo).sort()

test('the approved public catalog includes both owners, forks and archived repositories', () => {
  assert.equal(projects.length, 55)
  assert.equal(projects.filter(p => p.repo.startsWith('100pangci/')).length, 46)
  assert.equal(projects.filter(p => p.repo.startsWith('GalGame-Work/')).length, 9)
  assert.equal(projects.filter(p => p.upstream).length, 10)
  assert.equal(projects.filter(p => p.archived).length, 6)
  assert.equal(featuredProjects.length, 3)
})

test('project links and search anchors are unique', () => {
  assert.equal(new Set(projects.map(p => p.repo)).size, projects.length)
  assert.equal(new Set(projects.map(p => p.name.toLowerCase())).size, projects.length)
  for (const p of projects) {
    assert.match(p.name, /^[a-zA-Z0-9_.-]+$/)
    assert.equal(p.repo.split('/')[1], p.name)
    assert.ok(p.stack.length, p.name)
  }
})

for (const locale of ['zh', 'en', 'ja']) {
  test(locale + ' keeps the written project history and lists the remaining repositories once', () => {
    const about = read(locale + '/about.html')
    const section = about.match(/<h2 id="github-[\s\S]*?(?=<h2 id="linux-nas")/)?.[0]
    assert.ok(section, 'GitHub section before Linux / NAS')
    const [biography, appendix] = section.split('<details class="project-links">')
    assert.ok(appendix)
    assert.deepEqual(reposIn(section), expected)
    assert.deepEqual(reposIn(biography), projects.filter(p => p.inBiography).map(p => p.repo).sort())
    assert.match(biography, /GitHub-Stars-Release-Watcher/)
    // Keep the six pinned descriptions and the other ten, plus Chromorph and TeleVault.
    const entries = Array.from(biography.matchAll(/<li>(<a\b[\s\S]*?)<\/li>/g), m => m[1])
    const descriptions = entries.map(item => item.replace(/<a\b[^>]*>.*?<\/a>|<[^>]*>/g, '').trim())
    assert.ok(descriptions.filter(text => text.length >= 12).length >= 18)
    assert.ok(about.includes('href="/Blog-ywpc/' + locale + '/gallery/"'))
  })

  test(locale + ' renders the project collection without client-side JavaScript', () => {
    const gallery = read(locale + '/gallery/index.html')
    const home = read(locale + '/index.html')
    const about = read(locale + '/about.html')
    assert.doesNotMatch(gallery, /picsum\.photos/)
    assert.equal(gallery.match(/class="project-card"/g)?.length, projects.length)
    assert.deepEqual(reposIn(gallery.match(/<main class="project-gallery">[\s\S]*?<\/main>/)[0]), expected)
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
