export function drawPresent(ctx, x, y, w, h) {
  ctx.fillStyle = w > 45 ? '#006953' : '#bf2343'
  ctx.fillRect(x, y, w, h)
  ctx.fillStyle = '#ffffff38'
  ctx.fillRect(x, y, w, h * 0.2)
  ctx.fillStyle = '#ffdb70'
  ctx.fillRect(x + w / 2 - 3, y, 6, h)
  ctx.fillRect(x, y + h * 0.4, w, 4)
}

function drawTree(ctx, x, y, scale) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)
  ctx.fillStyle = '#604047'
  ctx.fillRect(-5, -18, 10, 18)
  for (let i = 0; i < 3; i++) {
    const width = 42 - i * 7
    const top = -68 - i * 22
    for (const snow of [false, true]) {
      const size = snow ? 0.43 : 1
      ctx.fillStyle = snow ? '#f8ffff' : '#186856'
      ctx.beginPath()
      ctx.moveTo(0, top)
      ctx.lineTo(width * size, top + 54 * size)
      ctx.lineTo(-width * size, top + 54 * size)
      ctx.fill()
    }
    for (let j = -1; j <= 1; j++) {
      ctx.fillStyle = ['#ff6471', '#ffdf74', '#85efff'][j + 1]
      ctx.fillRect(j * width / 2 - 3, top + 44 - j * 4, 6, 6)
    }
  }
  ctx.fillStyle = '#ffcf42'
  ctx.fillRect(-3, -121, 6, 18)
  ctx.fillRect(-9, -115, 18, 6)
  ctx.restore()
}

export function drawChristmas(ctx, width, height, ground, distance, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, ground)
  sky.addColorStop(0, '#82b8e4')
  sky.addColorStop(0.62, '#ffe5dc')
  sky.addColorStop(1, '#fff')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, width, height)
  ctx.fillStyle = '#fff9dc'
  ctx.beginPath()
  ctx.arc(710, 79, 34, 0, Math.PI * 2)
  ctx.fill()

  for (const layer of [1, 2]) {
    ctx.fillStyle = layer === 1 ? '#b9d7ef' : '#e3f3ff'
    ctx.beginPath()
    ctx.moveTo(0, ground)
    for (let x = 0; x <= width; x += 8) {
      const wave = Math.sin((x + distance * layer * 0.06) / 86 + layer)
      ctx.lineTo(x, 173 + layer * 32 + wave * 18)
    }
    ctx.lineTo(width, ground)
    ctx.fill()
  }

  for (let x = -130 - (distance * 0.28) % 340; x < width + 50; x += 340) {
    drawTree(ctx, x + 55, ground - 29, 0.58)
    drawTree(ctx, x, ground - 24, 0.93)
  }
  ctx.fillStyle = '#fff'
  for (let i = 0; i < 115; i++) {
    const size = 2 + i % 3
    const x = (i * 157 + Math.sin(time + i) * 10 + width) % width
    const y = (i * 73 + time * (20 + i % 23)) % ground
    ctx.fillRect(x, y, size, size)
  }
  ctx.fillRect(0, ground, width, height - ground)
  ctx.fillStyle = '#6088ad'
  ctx.fillRect(0, ground, width, 4)
  ctx.fillStyle = '#c6e6fa'
  for (let x = -(distance % 96); x < width; x += 96) {
    ctx.fillRect(x, ground + 23, 22, 4)
    ctx.fillRect(x + 38, ground + 49, 42, 5)
  }
}

const podium = ['santa', 'snowman', 'gingerbread']

export function raceCharacter(christmas, phase, rankings, pubkey) {
  if (!christmas || (phase !== 'racing' && phase !== 'finished')) return null
  const index = rankings.findIndex(player => player.pubkey === pubkey)
  return podium[index] ?? null
}

const colors = {
  R: '#d51c39', W: '#fffdfa', K: '#23233a', P: '#ffbb8c',
  Y: '#ffcf36', B: '#aa5426', C: '#d7833c', G: '#007755',
  I: '#a4cfe9', O: '#ff7521',
}

const sprites = {
  santa: [
    '.....RRRR.......',
    '...RRRRRRRR.....',
    '..RR.RRRRRRR....',
    '.WW.RRRRRRRRR...',
    '.WWWWWWWWWWWWW..',
    '....WPPPPPPPW...',
    '....WPPKPPPKW...',
    '....WWPPOOPWW...',
    '....WWWWWWWWW...',
    '...RRWWWKWWWRR..',
    '..RRRRWWWWWRRRR.',
    '.RWRRRRWWWRRRWR.',
    '.WWRRRRRWRRRRWW.',
    '.GGRKKKYYYKKRGG.',
    '...RKKKYKYKKR...',
    '...RRRRYYYRRR...',
    '...WWWWWWWWWW...',
    '....KKK...KKK...',
    '....KKKK..KKKK..',
  ],
  snowman: [
    '.....KKKKKK.....',
    '.....KKKKKK.....',
    '.....RRRRRR.....',
    '...KKKKKKKKKK...',
    '.....IWWWWW.....',
    '....IWWKWWKW....',
    '....IWWWWOOOOO..',
    '....IWWKWWKW....',
    '.....IWWKKW.....',
    '..B.RRRRRRRR.B..',
    'B.B..RRWWWW..B.B',
    '.BB.IWRRWKWW.BB.',
    '..BIWWRRWWWWWB..',
    '...IWWRWWKWWW...',
    '..IWWWWWWWWWWW..',
    '..IWWWWWWKWWWW..',
    '..IIWWWWWWWWWW..',
    '...IIWWWWWWWW...',
    '....IIIIIIII....',
  ],
  gingerbread: [
    '......BBBB......',
    '....BBCCCCBB....',
    '...BCCCCCCCCB...',
    '...BCCCKCCKCB...',
    '...BCCCCCCCCB...',
    '...BCCWCCCCWB...',
    '....BCCWWWWB....',
    '.BB..BCCCCB..BB.',
    'BCCBBRRCCRRBBCCB',
    'BCCWCRRYYRRCWCCB',
    '.BCWCRRCCRRCWCB.',
    '..BBCCCCGCCCBB..',
    '....BCCCCCCB....',
    '....BCCCRCCB....',
    '...BCCCCBCCCB...',
    '...BCCCB.BCCB...',
    '..BWWWWB.BWWWB..',
    '..BCCCCB.BCCCB..',
    '...BBBB...BBB...',
  ],
}

export function drawCharacter(ctx, character) {
  const rows = sprites[character]
  for (let y = 0; y < rows.length; y++) {
    const row = rows[y]
    for (let x = 0; x < row.length; x++) {
      if (row[x] === '.') continue
      ctx.fillStyle = colors[row[x]]
      ctx.fillRect(x * 3, y * 3 - 5, 3, 3)
    }
  }
}
