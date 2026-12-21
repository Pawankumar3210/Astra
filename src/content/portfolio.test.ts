import { describe, expect, it } from 'vitest'
import { portfolio, publicContact } from './portfolio'

describe('portfolio content', () => {
  it('features the required missions and omits retired work', () => {
    const titles = portfolio.projects.map((project) => project.title)
    expect(titles).toEqual([
      'StratoSense',
      'ResuMint',
      'Ghost Reader',
      'Wisdom Vault',
      'DoxDock',
      'RepoWarp',
      'EntryFy',
    ])
    expect(portfolio.projects.map((project) => project.missionId)).toEqual([
      'AST-01',
      'AST-02',
      'AST-03',
      'AST-04',
      'AST-05',
      'AST-06',
      'AST-07',
    ])
    const content = JSON.stringify(portfolio)
    expect(content).not.toMatch(/PuzzleFlow|ResQChain|TenderTrace/i)
  })

  it('keeps the journey focused on evidence-backed work', () => {
    const journey = new Map(portfolio.journey.map((item) => [item.id, item]))
    expect(journey.has('github-start')).toBe(false)
    expect(journey.has('stratosense')).toBe(true)
    expect(journey.has('ghostreader')).toBe(true)
    expect(journey.has('entryfy')).toBe(true)
    expect(journey.get('entryfy')?.period).toBe('Nov 2026 – Dec 2026')
    expect(journey.get('next-orbit')?.title).toBe('Future focus')
    expect(journey.get('dsa')?.period).toBe('Present')
    expect(journey.get('doxdock')?.title).toBe('DoxDock open-source contributions')
    expect(journey.get('doxdock')?.title).not.toMatch(/\bten\b|\d+\s+merged/i)
    expect(journey.get('doxdock')?.period).toBe('Aug 2026 – Sep 2026')
    expect(journey.get('slug')?.period).toBe('May 2026 – Present')

    const weight = (period: string) => {
      if (period === 'Present') return 99999
      if (period === 'Next') return 100000
      const month = /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{4})/.exec(period)
      if (!month) return 0
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      return Number(month[2]) * 12 + months.indexOf(month[1])
    }
    const periods = portfolio.journey.map((item) => weight(item.period))
    const sorted = [...periods].sort((a, b) => a - b)
    expect(periods).toEqual(sorted)
  })

  it('does not publish empty contact destinations', () => {
    for (const channel of publicContact) {
      expect(channel.href.length).toBeGreaterThan(0)
    }
  })

  it('keeps journey entries complete', () => {
    for (const item of portfolio.journey) {
      expect(item.title.length).toBeGreaterThan(0)
      expect(item.description.length).toBeGreaterThan(0)
      expect(item.period.length).toBeGreaterThan(0)
    }
  })

  it('plots every requested journey category', () => {
    const categories = new Set(portfolio.journey.map((item) => item.category))
    for (const category of [
      'education',
      'opensource',
      'hackathon',
      'future',
    ]) {
      expect(categories.has(category as (typeof portfolio.journey)[number]['category'])).toBe(true)
    }
  })

  it('publishes the confirmed profile, resume, and production origin', () => {
    expect(portfolio.siteUrl).toBe('https://pawankumarg.vercel.app')
    expect(portfolio.resumeUrl).toBe('/pawan-kumar-g-resume.pdf')
    expect(JSON.stringify(portfolio)).toContain('https://www.linkedin.com/in/pawan-kumar-g/')
    expect(portfolio.journey.some((item) => item.id === 'slug')).toBe(true)
  })

  it('keeps mission files internally consistent', () => {
    const ids = portfolio.projects.map((project) => project.id)
    const missionIds = portfolio.projects.map((project) => project.missionId)
    const screenshots = portfolio.projects.map((project) => project.screenshot)
    expect(new Set(ids).size).toBe(ids.length)
    expect(new Set(missionIds).size).toBe(missionIds.length)
    expect(new Set(screenshots).size).toBe(screenshots.length)
    for (const project of portfolio.projects) {
      expect(project.screenshot).toMatch(/^\/projects\/.+\.(jpg|png|webp)$/)
      expect(project.imageAlt.length).toBeGreaterThan(0)
      expect(project.shortDescription.length).toBeGreaterThan(0)
      expect(project.features.length).toBeGreaterThan(0)
    }
  })

  it('publishes architecture, availability, now, and shortcut data', () => {
    expect(portfolio.owner.availability.length).toBeGreaterThan(0)
    expect(portfolio.now.updated).toBe('December 2026')
    expect(portfolio.now.items.length).toBeGreaterThanOrEqual(3)
    expect(portfolio.paletteShortcut).toBe('Ctrl/⌘ + K')
    expect(portfolio.terminalShortcut).toBe('Ctrl/⌘ + J')
    for (const project of portfolio.projects) {
      expect(project.architecture.length).toBeGreaterThanOrEqual(3)
      for (const node of project.architecture) {
        expect(node.label.length).toBeGreaterThan(0)
        expect(node.detail.length).toBeGreaterThan(0)
      }
    }
  })

  it('only publishes http(s) destinations', () => {
    for (const project of portfolio.projects) {
      for (const url of [project.repositoryUrl, project.liveUrl]) {
        if (url) expect(url).toMatch(/^https:\/\//)
      }
    }
    for (const channel of publicContact) {
      expect(channel.href).toMatch(/^(https:\/\/|mailto:)/)
    }
  })
})
