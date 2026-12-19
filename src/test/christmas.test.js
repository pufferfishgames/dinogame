import { readFileSync } from 'node:fs'
import { expect, it, vi } from 'vitest'

const app = readFileSync(new URL('../App.svelte', import.meta.url), 'utf8')

it('defaults to Original and lets players switch either way', () => {
  expect(app.includes('let christmas = false')).toBe(true)
  for (const [label, active, value] of [['Original', '!christmas', false], ['Christmas', 'christmas', true]]) {
    const button = app.split('>' + label + '</button>')[0].split('<button').pop()
    expect(button).toContain('aria-pressed={' + active + '}')
    expect(button).toContain('christmas = ' + value)
  }
})

it('draws presents within the original obstacle bounds', async () => {
  const { drawPresent } = await import('../game/christmas.js')
  const fillRect = vi.fn()
  drawPresent({ fillRect }, 120, 240, 30, 45)
  expect(fillRect).toHaveBeenCalledWith(120, 240, 30, 45)
  for (const [x, y, w, h] of fillRect.mock.calls) {
    expect(x >= 120 && y >= 240 && x + w <= 150 && y + h <= 285).toBe(true)
  }
})
