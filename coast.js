// Seaside at noon. The low-resolution canvas is drawn once, then reused
// as the background for the animated traffic, gulls and water below.
function createCoast() {
  const art = document.createElement('canvas')
  art.width = 320
  art.height = 144
  const g = art.getContext('2d')
  let seed = 1984
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const pick = (colors) => colors[Math.floor(random() * colors.length)]
  function box(x, y, w, h, c) {
    g.fillStyle = c
    g.fillRect(Math.floor(x), Math.floor(y), w, h)
  }
  function dot(x, y, c) {
    box(x, y, 1, 1, c)
  }
  function line(x, y, a, b, c) {
    const n = Math.max(Math.abs(x - a), Math.abs(y - b), 1)
    for (let i = 0; i <= n; i++) dot(Math.round(x + ((a - x) * i) / n), Math.round(y + ((b - y) * i) / n), c)
  }
  function blob(x, y, r, c) {
    for (let j = -r; j <= r; j++) {
      const dx = Math.round(Math.sqrt(r * r - j * j))
      box(x - dx, y + j, dx * 2 + 1, 1, c)
    }
  }
  const sky = [
    '#1c51b7',
    '#205fc3',
    '#276dd2',
    '#327de0',
    '#448ded',
    '#5c9df3',
    '#76aff9',
    '#94c3fd',
    '#b3d8ff',
    '#c6e6ff',
  ]
  const pattern = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
  for (let y = 0; y < 98; y++) {
    const f = y * 0.089
    box(0, y, 320, 1, sky[Math.floor(f)])
    for (let x = 0; x < 320; x++)
      if (pattern[(x % 4) + (y % 4) * 4] / 16 < f % 1) dot(x, y, sky[Math.ceil(f)])
  }
  function cloud(x, y, r) {
    const shadow = ['#8babde', '#b0c7ee', '#d5e4fd', '#edf5ff', '#fff']
    blob(x, y, r, shadow[0])
    blob(x - 1, y - 1, r, shadow[1])
    blob(x - 1, y - 2, Math.round(r * 0.9), shadow[2])
    blob(x - 2, y - 3, Math.round(r * 0.8), shadow[3])
    blob(x - 3, y - 4, Math.round(r * 0.72), shadow[4])
    if (r > 10) {
      for (let i = 0; i < 7; i++) {
        const a = random() * Math.PI * 2
        const X = x + Math.cos(a) * r * 0.94,
          Y = y + Math.sin(a) * r * 0.94
        const size = Math.round(2 + random() * r * 0.24)
        blob(X, Y, size, pick(shadow.slice(1, 4)))
        blob(X - 1, Y - 2, size - 1, 'white')
      }
    }
  }
  for (let i = 0; i < 64; i++) cloud(i * 6, 93 - random() * 5, Math.ceil(2 + random() * 5))
  for (const v of [
    [21, 56, 10],
    [40, 58, 6],
    [59, 59, 4],
    [283, 43, 5],
    [277, 46, 6],
    [265, 47, 3],
    [177, 22, 19],
    [190, 33, 14],
    [208, 36, 8],
    [218, 37, 4],
    [164, 37, 20],
    [166, 58, 30],
    [144, 57, 14],
    [192, 58, 18],
    [136, 69, 14],
    [116, 75, 11],
    [99, 79, 6],
    [199, 72, 17],
    [218, 74, 11],
    [233, 78, 6],
    [145, 74, 17],
    [168, 69, 22],
    [181, 74, 14],
  ])
    cloud(...v)
  box(90, 86, 225, 1, '#ffffffa0')
  box(105, 88, 87, 1, '#ffffffb0')
  for (let x = 175; x < 271; x++) {
    const y = Math.round(96 - 10 * Math.sin(((x - 175) / 96) * Math.PI) ** 2 - random() * 2)
    box(x, y, 1, 98 - y, '#467d82')
    box(x, y, 1, 2, '#80bd85')
    if (random() < 0.25) dot(x, y + 3, '#285b78')
  }
  box(237, 77, 3, 12, '#fffde1')
  box(237, 77, 3, 4, '#fb505d')
  box(236, 76, 5, 1, '#a23e46')
  box(238, 74, 1, 2, '#ffefc7')
  box(0, 96, 320, 14, '#1986ba')
  box(0, 99, 320, 10, '#25b1cf')
  box(0, 102, 320, 7, '#5bd7dc')
  box(0, 105, 320, 5, '#b3f1de')
  for (let i = 0; i < 320; i++)
    box(
      random() * 320,
      96 + Math.floor(random() * 11),
      Math.round(random() * 3) + 1,
      1,
      pick(['#fffeff', '#a5f1f2', '#279fcf', '#c7fbf2']),
    )
  box(0, 108, 320, 17, '#e0d8c4')
  box(0, 109, 320, 3, '#c5b99c')
  box(0, 113, 320, 2, '#a79e92')
  for (let x = 4; x < 320; x += 9) box(x, 116, 1, 8, '#bbb6ab')
  box(0, 105, 320, 1, '#fff5e5')
  box(0, 107, 320, 1, '#fff5e5')
  for (let i = 0; i < 320; i += 18) box(i + 5, 105, 1, 6, '#fbefd7')
  box(0, 124, 320, 20, '#777f97')
  box(0, 124, 320, 2, '#5b6178')
  box(0, 127, 320, 1, '#e4decf')
  for (let i = 0; i < 900; i++) dot(random() * 320, 128 + random() * 16, pick(['#8189a1', '#69738b']))
  for (let x = 0; x < 320; x += 16) box(x, 136, 8, 1, '#fcf5df')
  const ink = '#25253c',
    cream = '#ffe6b9'
  // Shop, awning and shelves.
  box(0, 65, 72, 59, '#d5b698')
  box(0, 72, 23, 10, '#7fa9bc')
  box(0, 99, 22, 25, ink)
  for (let i = 0; i < 14; i++) box(i * 2, 96, 2, 6, i % 2 ? '#419ba0' : '#fcf7dd')
  box(24, 54, 69, 70, '#753e32')
  for (let y = 56; y < 90; y += 2) box(25, y, 67, 1, y % 4 ? '#a35b40' : '#954d37')
  box(21, 52, 74, 3, '#433140')
  box(23, 55, 70, 2, '#5b3331')
  box(57, 60, 27, 19, cream)
  box(59, 62, 23, 14, '#629bbd')
  for (let i = 0; i < 4; i++) line(60 + i * 5, 73, 64 + i * 5, 69, '#98c4d9')
  box(70, 62, 1, 14, cream)
  box(59, 64, 23, 2, cream)
  box(31, 63, 20, 11, cream)
  box(32, 64, 18, 9, ink)
  const sign = ['11101110101', '00101010101', '11101110111', '10001010001', '11101010001']
  sign.forEach((row, i) =>
    [...row].forEach((ch, j) => {
      if (ch === '1') dot(36 + j, 66 + i, cream)
    }),
  )
  box(24, 94, 69, 30, ink)
  box(30, 99, 39, 24, '#452e32')
  for (let y = 100; y < 120; y += 6) {
    for (let x = 31; x < 68; x += 2) {
      const h = Math.floor(2 + random() * 3)
      box(
        x,
        y + 4 - h,
        random() < 0.6 ? 1 : 2,
        h,
        pick(['#fff6d0', '#eca040', '#e85747', '#51b6ad', '#759cce']),
      )
    }
    box(30, y + 4, 39, 1, '#9e7354')
  }
  box(72, 99, 14, 25, '#7399aa')
  box(72, 99, 14, 3, cream)
  line(74, 113, 80, 107, '#a4c2ce')
  line(75, 114, 81, 108, '#a4c2ce')
  box(21, 86, 75, 8, '#e7433c')
  box(21, 86, 75, 1, '#ff7751')
  box(21, 93, 75, 2, '#ae2938')
  for (let x = 21; x < 95; x += 5) box(x, 95, 4, 1, '#951d32')
  for (let i = 0; i < 5; i++) box(49 + i * 4, 89, 2, 2, '#fff4d3')
  box(98, 102, 12, 22, '#fcfaf0')
  box(99, 103, 10, 3, '#e64946')
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 4; i++) box(99 + i * 2.6, 108 + j * 3, 2, 2, pick(['#378dbc', '#f0935f', '#73d4d9']))
  box(100, 119, 8, 3, ink)
  box(111, 116, 4, 8, '#3185c2')
  // Shadows, cables, road signs and lampposts.
  for (const [x, y] of [
    [138, 45],
    [250, 0],
    [305, 0],
  ]) {
    for (let z = 0; z < 20; z++) box(x - z, 124 + z, 4, 1, '#313e6066')
    box(x, y, 4, 124 - y, '#817976')
    box(x + 2, y, 1, 124 - y, '#d4c7a7')
    box(x - 1, y + 2, 6, 2, '#666476')
  }
  box(55, 42, 2, 10, '#544350')
  box(53, 43, 6, 1, ink)
  for (let j = 0; j < 4; j++) {
    for (const [x, y, a, b, d] of [
      [56, 44, 140, 59, 9],
      [140, 59, 251, 7, 15],
      [251, 7, 307, 13, 6],
    ]) {
      for (let i = x; i < a; i++) {
        const p = (i - x) / (a - x)
        dot(i, y + (b - y) * p + 4 * d * p * (1 - p) + j * 1.8, ink)
      }
    }
  }
  box(218, 61, 34, 2, '#656079')
  box(220, 62, 21, 8, '#343a4e')
  box(181, 92, 2, 32, '#dd692c')
  blob(182, 92, 5, '#ff8c40')
  blob(182, 92, 4, '#fffce8')
  box(271, 94, 1, 30, '#938887')
  for (let j = 0; j < 5; j++) box(267 + j, 93 + j, 9 - j * 2, 1, '#d33944')
  box(289, 23, 11, 49, ink)
  box(290, 24, 9, 8, '#ee404a')
  box(292, 28, 5, 2, cream)
  dot(294, 26, 'white')
  const neon = [
    '11111',
    '00001',
    '00001',
    '00001',
    '00001',
    '11111',
    '00000',
    '00000',
    '10001',
    '10010',
    '10100',
    '11000',
    '10100',
    '10010',
    '10001',
    '00000',
    '00000',
    '11110',
    '10001',
    '10001',
    '11110',
    '10000',
    '10000',
    '10000',
    '00000',
    '00000',
    '11111',
  ]
  neon.forEach((r, i) =>
    [...r].forEach((v, j) => {
      if (v === '1') dot(292 + j, 36 + i, i > 16 ? '#ffb45b' : '#ff76a4')
    }),
  )
  box(300, 31, 5, 1, ink)
  box(300, 64, 5, 1, ink)
  // A cat on the wall.
  box(200, 109, 6, 4, '#e08a42')
  box(199, 108, 4, 3, '#ed9a4e')
  dot(199, 107, '#995936')
  dot(202, 107, '#995936')
  box(205, 112, 5, 1, '#ba6736')
  // Tree crowns with dappled light.
  box(8, 35, 5, 89, '#583b33')
  box(8, 48, 2, 76, '#845239')
  for (let i = 0; i < 70; i++) {
    const x = random() * 83 - 9,
      y = random() * 53 - 9
    if (x + y * 1.2 > 65) continue
    const r = Math.round(6 + random() * 9)
    blob(x, y, r, '#143e38')
    blob(x - 2, y - 2, r - 1, '#216338')
    blob(x - 3, y - 4, r - 3, pick(['#398334', '#56a438']))
    for (let k = 0; k < 90; k++) {
      const a = random() * 6.28,
        l = random() * r * 0.87
      const u = Math.cos(a) * l,
        v = Math.sin(a) * l
      dot(x + u, y + v, u + v < 0 ? pick(['#83bf3d', '#aed846', '#62a82d']) : pick(['#134738', '#398839']))
    }
  }
  return art
}

// Precompute the dusk palette once. Keep shop lights, neon and the horizon warm.
function nightCoast(day) {
  const night = document.createElement('canvas')
  night.width = 320
  night.height = 144
  const g = night.getContext('2d')
  const pixels = day.getContext('2d').getImageData(0, 0, 320, 144)
  const data = pixels.data
  for (let y = 0; y < 144; y++)
    for (let x = 0; x < 320; x++) {
      const i = (y * 320 + x) * 4
      const [r, b, c] = [data[i], data[i + 1], data[i + 2]]
      const neon = (x >= 290 && x < 300 && y >= 24 && y <= 62) || (x >= 32 && x <= 50 && y >= 64 && y < 73)
      if (neon && r > 190) continue
      const warm = (x >= 59 && x < 82 && y >= 62 && y < 76) || (x >= 72 && x < 86 && y >= 99 && y < 124)
      if (warm) {
        data[i] = 255
        data[i + 1] = 94 + b * 0.62
        data[i + 2] = 22 + c * 0.43
      } else if (x >= 30 && x < 69 && y >= 99 && y < 123) {
        data[i] = r + 42
        data[i + 1] = b * 0.83
        data[i + 2] = c * 0.62
      } else {
        const sunset = y < 96 && x > 94 ? Math.pow(y / 96, 4) : 0
        data[i] = r * 0.28 + sunset * 80 + 4
        data[i + 1] = b * 0.24 + sunset * 23 + 3
        data[i + 2] = c * 0.48 + 17
      }
    }
  g.putImageData(pixels, 0, 0)
  g.fillStyle = '#fff1b9'
  for (let y = -9; y <= 9; y++)
    for (let x = -9; x <= 9; x++)
      if (x * x + y * y < 89 && (x - 4) ** 2 + (y + 3) ** 2 > 65) g.fillRect(98 + x, 24 + y, 1, 1)
  function glow(x, y, r, color) {
    const grad = g.createRadialGradient(x, y, 0, x, y, r)
    grad.addColorStop(0, color)
    grad.addColorStop(1, '#ff9c4200')
    g.fillStyle = grad
    g.fillRect(x - r, y - r, 2 * r, 2 * r)
  }
  glow(98, 24, 23, '#fff2ac40')
  glow(71, 69, 26, '#ffb75759')
  glow(58, 110, 41, '#ff942548')
  glow(295, 47, 22, '#ff347141')
  glow(183, 92, 15, '#ff952f96')
  return night
}

function animateCoast(reduced) {
  const scene = document.querySelector('.seaside canvas')
  const pause = document.querySelector('.pause')
  const sky = document.querySelector('.sky-switch')
  const day = createCoast(),
    night = nightCoast(day)
  const g = scene.getContext('2d', { alpha: false })
  // Three positions per pixel let sprites glide while retaining square edges.
  scene.width = 960
  scene.height = 432
  g.scale(3, 3)
  g.imageSmoothingEnabled = false
  const ink = '#151b35',
    cream = '#fff5ce',
    skin = '#f5aa70'
  const snap = (n) => Math.round(n * 3) / 3
  const { sin, cos, round } = Math
  let t = 0,
    dusk = 0,
    dark = false,
    paused = reduced.matches,
    visible = false,
    raf = 0,
    last = 0
  const bursts = []
  function box(x, y, w, h, c) {
    g.fillStyle = c
    g.fillRect(snap(x), snap(y), w, h)
  }
  function stepLine(x, y, x2, y2, color, width = 1) {
    const n = Math.max(Math.abs(x2 - x), Math.abs(y2 - y), 1)
    for (let i = 0; i <= n; i++)
      box(round(x + ((x2 - x) * i) / n), round(y + ((y2 - y) * i) / n), width, 1, color)
  }
  function sprite(x, y, direction = 1) {
    g.save()
    g.translate(snap(x), snap(y))
    g.scale(direction, 1)
  }
  function world() {
    g.drawImage(day, 0, 0)
    if (dusk > 0) {
      g.globalAlpha = dusk
      g.drawImage(night, 0, 0)
      for (let i = 0; i < 58; i++) {
        const x = 50 + ((i * 97) % 237),
          y = 3 + ((i * i * 31) % 55)
        const shine = 0.55 + 0.45 * sin(2 * t + i * 31)
        g.globalAlpha = dusk * shine
        box(x, y, 1, 1, cream)
        if (i % 6 === 0 && shine > 0.88) {
          box(x - 1, y, 3, 1, cream)
          box(x, y - 1, 1, 3, cream)
        }
      }
      const star = (t % 10) * 0.6
      if (star < 1)
        for (let i = 0; i < 16; i++) {
          g.globalAlpha = dusk * sin(star * Math.PI) * (1 - i / 16)
          box(224 - star * 85 + i, 7 + star * 33 - round(i * 0.4), 1, 1, cream)
        }
      g.globalAlpha = dusk
      box(179, 90, 7, 5, '#ffe089')
      box(180, 89, 5, 7, cream)
      g.globalAlpha = dusk * (0.6 + 0.4 * sin(3 * t))
      for (let i = 0; i < 14; i++) box(98 + sin(i * 3 + t * 2) * 3, 96 + (i % 9), 3 + (i % 4), 1, '#fff0a6')
      g.globalAlpha = 1
    }
    const lamp = t % 14 < 7 ? 0 : t % 14 < 9 ? 1 : 2
    for (let i = 0; i < 3; i++) {
      const c = i === lamp ? ['#72ffc6', '#ffd464', '#ff6555'][i] : '#4c566a'
      box(224 + 6 * i, 64, 2, 4, c)
      box(223 + 6 * i, 65, 4, 2, c)
    }
    if (t % 3 < 0.62) {
      box(237, 74, 3, 2, '#ffffba')
      box(236, 75, 5, 1, '#fff2c0')
    }
    for (let i = 0; i < 5; i++) {
      const x = 227 - ((t * 8 + 110) % 387) + i * 7 + 110,
        y = 33 + sin(t * 0.8 + i) * 3 + i * 1.4
      const wing = round(sin(t * 6 + i) * 1.4)
      sprite(x, y)
      box(-1, 0, 3, 1, ink)
      for (const d of [-1, 1]) {
        box(d * 2, wing, 1, 1, ink)
        box(d * 3, wing * 2, 1, 1, ink)
      }
      g.restore()
    }
    // Clip the boat and reflections behind the poles and roadside signs.
    g.save()
    g.beginPath()
    for (const [x, w] of [
      [111, 27],
      [142, 35],
      [188, 62],
      [254, 13],
      [276, 29],
      [309, 11],
    ])
      g.rect(x, 92, w, 13)
    g.clip()
    for (let i = 0; i < 28; i++) {
      const x = 96 + ((i * 29 + t * 4) % 217)
      g.globalAlpha = 0.48 + 0.42 * sin(t * 3 + i)
      box(x, 97 + (i % 8), 1 + (i % 4), 1, '#e1ffff')
    }
    g.globalAlpha = 1
    sprite(111 + ((t * 2.3 + 44) % 222), 101 + sin(t * 2) * 0.67)
    box(-6, 2, 10, 1, '#deffff')
    box(0, -9, 1, 10, ink)
    for (let i = 0; i < 8; i++) box(1, -8 + i, 1 + Math.floor(i * 0.72), 1, dusk > 0.5 ? '#ac91b0' : '#fff')
    box(-3, 0, 11, 1, '#ac4749')
    box(-2, 1, 8, 1, '#573c52')
    g.restore()
    g.restore()
    box(209, 111, 2, 1, '#ba6736')
    box(210 + sin(t * 4), 110, 1, 2, '#d17c3a')
    for (let i = 0; i < 6; i++) {
      const f = (i * 0.16 + t * 0.074) % 1
      box(8 + i * 10 + sin(f * 19 + i) * 6 + f * 13, 20 + f * 103, 2, 1, dusk > 0.5 ? '#547054' : '#b7ca43')
    }
  }
  function head(x, y, cap) {
    box(x, y, 5, 5, skin)
    box(x, y + 1, 2, 4, '#bd6343')
    box(x + 4, y + 2, 1, 1, ink)
    box(x - 1, y, 3, 4, ink)
    box(x, y - 1, 5, 2, ink)
    box(x + 1, y + 3, 1, 1, skin)
    if (cap) {
      box(x - 1, y - 2, 5, 2, cap)
      box(x - 1, y - 1, 8, 1, cap)
    }
  }
  function walk(x, y, direction, shirt, phase, hat) {
    const swing = sin(t * 6 + phase),
      stride = round(swing * 3)
    sprite(x, y, direction)
    box(-6, 0, 11, 1, '#28244061')
    for (const d of [-1, 1]) {
      const foot = d * stride,
        dy = d * cos(t * 6 + phase) > 0.25 ? -1 : 0
      stepLine(d - 1, -7, foot - 1, -2 + dy, d > 0 ? '#2b3b59' : ink, 2)
      box(foot - 1, -1 + dy, 3, 1, cream)
    }
    g.translate(0, -round(Math.abs(swing)))
    box(-3, -13, 6, 7, shirt)
    box(-3, -13, 2, 7, '#1817304d')
    box(-5, -12, 3, 6, '#603b3c')
    box(-5, -11, 2, 3, '#ad6545')
    stepLine(-1, -12, -stride - 1, -9, shirt, 2)
    stepLine(-stride - 1, -9, -stride - 1, -7, skin, 2)
    head(-2, -18, hat)
    g.restore()
  }
  function dog(x) {
    const s = round(sin(t * 12))
    sprite(x, 124)
    box(-4, -5, 8, 4, '#c96636')
    box(-4, -5, 8, 2, '#ef9c42')
    box(2, -8, 5, 5, '#f1a047')
    box(2, -9, 2, 4, '#854338')
    box(5, -6, 3, 2, cream)
    box(7, -6, 1, 1, ink)
    box(5, -7, 1, 1, ink)
    box(2, -4, 3, 1, '#ef3651')
    for (const d of [-1, 1]) box(d * (3 + s) - 1, -2, 2, 2, cream)
    box(-6, -6, 3, 2, '#f5ac59')
    box(-7, -7 + s, 2, 2, cream)
    g.restore()
  }
  function bike(x) {
    sprite(x, 128)
    for (const c of [-7, 7]) {
      for (let i = 0; i < 34; i++) box(c + round(4 * cos(i * 0.19)), round(4 * sin(i * 0.19)) - 5, 1, 1, ink)
      box(c, -5, 1, 1, cream)
      box(c + round(cos(t * 6) * 3), -5 + round(sin(t * 6) * 3), 1, 1, cream)
    }
    for (const [a, b, c, d] of [
      [-7, -5, -3, -10],
      [-7, -5, 0, -5],
      [-3, -10, 0, -5],
      [0, -5, 5, -11],
      [5, -11, 7, -5],
      [-3, -10, 5, -11],
    ])
      stepLine(a, b, c, d, '#e74136')
    box(4, -13, 2, 3, ink)
    stepLine(-3, -11, 1, -16, '#449bbe', 5)
    head(2, -21, cream)
    stepLine(2, -15, 5, -13, skin, 2)
    for (const d of [-1, 1]) {
      const y = -6 + round(2 * d * sin(t * 6)),
        x = round(2 * d * cos(t * 6))
      stepLine(-2, -11, x + 1, y - 3, d === 1 ? ink : '#363467', 2)
      stepLine(x + 1, y - 3, x, y, ink, 2)
      box(x, y, 3, 1, cream)
    }
    g.restore()
  }
  function wheels(a, b) {
    for (const x of [a, b]) {
      box(x - 3, -5, 6, 4, ink)
      box(x - 2, -6, 4, 6, ink)
      box(x - 1, -4, 2, 2, '#acbed4')
      box(x + round(cos(11 * t) * 2), -3 + round(sin(11 * t) * 2), 1, 1, '#687490')
    }
  }
  function beam(x) {
    if (!dusk) return
    for (let i = 0; i < 22; i++) {
      g.globalAlpha = dusk * 0.44 * (1 - i / 22)
      box(x + i, -6, 1, 2 + Math.floor(i * 0.32), '#fff7af')
    }
    g.globalAlpha = 1
  }
  function car(x, blue) {
    if (x > 320 || x < -48) return
    const body = blue ? '#197ac6' : '#ed3932',
      rim = blue ? '#89e0ff' : '#ff9672'
    sprite(x, 142)
    box(2, -2, 39, 2, '#2123408a')
    box(2, -10, 38, 7, ink)
    box(5, -11, 27, 1, ink)
    for (let i = 0; i < 6; i++) {
      box(10 - i, -16 + i, 16 + 2 * i, 1, body)
      if (i) box(11 - i, -16 + i, 14 + 2 * i, 1, '#243451')
    }
    box(10, -16, 16, 1, rim)
    box(17, -15, 2, 5, body)
    stepLine(11, -14, 8, -11, '#79a9cd', 3)
    stepLine(21, -14, 19, -12, '#79a9cd', 2)
    box(24, -13, 2, 3, ink)
    box(25, -12, 2, 1, skin)
    box(1, -10, 36, 6, body)
    box(0, -9, 41, 5, body)
    box(1, -10, 35, 1, rim)
    box(32, -10, 6, 1, rim)
    box(19, -9, 3, 1, ink)
    box(16, -8, 1, 4, '#43142c66')
    box(0, -5, 42, 2, '#4a223477')
    box(39, -5, 3, 1, cream)
    box(1, -9, 4, 2, '#ffb434')
    box(0, -8, 2, 2, '#ff382c')
    box(37, -8, 4, 2, cream)
    box(29, -11, 3, 2, body)
    wheels(8, 32)
    beam(41)
    g.restore()
  }
  function bus(x) {
    if (x < 0 || x > 390) return
    sprite(x, 134, -1)
    box(2, -3, 62, 3, '#151d3877')
    box(2, -22, 62, 19, ink)
    box(0, -21, 66, 17, '#e3e8dd')
    box(0, -11, 66, 5, '#2777ad')
    box(3, -23, 57, 2, '#f8fff6')
    box(6, -24, 24, 2, '#b4bdc1')
    for (let i = 0; i < 8; i++) {
      const a = 2 + i * 8
      box(a, -20, 6, 8, '#273951')
      box(a, -20, 5, 6, dusk > 0.5 ? '#ffbf66' : '#507c9b')
      if (i % 3) {
        box(a + 2, -17, 2, 3, ink)
        box(a + 1, -14, 4, 2, ink)
      }
      stepLine(a + 2, -19, a, -17, '#cee6e780')
    }
    box(49, -20, 7, 16, ink)
    box(50, -19, 2, 13, '#506289')
    box(53, -19, 2, 13, '#506289')
    wheels(8, 58)
    box(63, -7, 3, 2, cream)
    box(0, -7, 2, 2, '#fc4238')
    beam(66)
    g.restore()
  }
  let rain=false, xCar=38, speed=0, throttle=0
  const weather=document.querySelector('#rain')
  weather.onclick=()=>{
    rain=!rain
    weather.setAttribute('aria-pressed',rain)
    update()
  }
  for(const key of document.querySelectorAll('[data-drive]')){
    key.onpointerdown=e=>{
      key.setPointerCapture(e.pointerId)
      throttle=Number(key.dataset.drive)
    }
    key.onlostpointercapture=key.onblur=key.onkeyup=()=>throttle=0
    key.onkeydown=e=>{
      if(['ArrowLeft','ArrowRight'].includes(e.key)){
        e.preventDefault()
        throttle=e.key==='ArrowRight'?1:-1
      }
    }
    key.onclick=()=>{
      xCar=(xCar+Number(key.dataset.drive)*8+402)%362-40
      draw()
    }
  }
  function draw() {
    world()
    const walker = ((t * 7 + 135) % 390) - 28
    walk(330 - ((t * 6 + 64) % 360), 123, -1, '#fe6550', 1, cream)
    walk(330 - ((t * 6 + 51) % 360), 123, -1, '#7ecbe1', 3, null)
    walk(walker, 124, 1, '#ffb438', 0, '#d83939')
    dog(walker + 15)
    bike(((t * 23 + 66) % 525) - 15)
    bus(394 - ((t * 36 + 480) % 662))
    car(((t * 53 + 218) % 740) - 46, false)
    car(xCar,true)
    if(rain){
      box(0,0,320,144,"#102e5666")
      for(let i=0;i<145;i++) box((i*83+320-t*23%320)%320,(i*37+t*(95+i%40))%144,1,3,"#d7f5ff99")
    }
    if (dusk > 0) box(0, 100, 320, 44, 'rgba(12,12,56,' + dusk * 0.15 + ')')
    for (let i = bursts.length - 1; i >= 0; i--) {
      const { x, y, time } = bursts[i],
        age = t - time
      if (age > 1.25) {
        bursts.splice(i, 1)
        continue
      }
      g.globalAlpha = 1 - age / 1.25
      for (let j = 0; j < 26; j++) {
        const angle = j * 2.4,
          r = (1 - Math.exp(-3 * age)) * (8 + (j % 4) * 4)
        const a = x + cos(angle) * r,
          b = y + sin(angle) * r + age * age * 13
        box(a, b, 1, 1, [cream, '#ff9167', '#8cffff', '#fff'][j % 4])
        box(a + 1, b, 1, 1, '#ffffea88')
      }
      g.globalAlpha = 1
    }
  }
  function frame(now) {
    raf = 0
    const dt = last ? Math.min(0.065, (now - last) / 1000) : 0
    last = now
    t += dt
    speed+=(throttle*110-speed)*(1-Math.exp(-6*dt))
    xCar=(xCar+speed*dt+402)%362-40
    dusk = Math.max(0, Math.min(1, dusk + (dark ? 1 : -1) * dt * 1.4))
    draw()
    raf = requestAnimationFrame(frame)
  }
  function update() {
    cancelAnimationFrame(raf)
    last = 0
    if (paused || !visible || document.hidden) {
      dusk = Number(dark)
      draw()
    } else raf = requestAnimationFrame(frame)
    scene.title = paused ? 'Tap to switch between day and night' : 'Tap for fireworks'
    pause.classList.toggle('still', paused)
    pause.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation')
    sky.classList.toggle('still', dark)
    sky.setAttribute('aria-label', dark ? 'Switch to day' : 'Switch to night')
  }
  function toggle() {
    dark = !dark
    update()
  }
  pause.addEventListener('click', () => {
    paused = !paused
    update()
  })
  sky.addEventListener('click', toggle)
  scene.addEventListener('click', (e) => {
    if (paused) {
      toggle()
      return
    }
    const rect = scene.getBoundingClientRect()
    if (bursts.length >= 8) bursts.shift()
    bursts.push({
      x: (320 * (e.clientX - rect.left)) / rect.width,
      y: (144 * (e.clientY - rect.top)) / rect.height,
      time: t,
    })
  })
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    update()
  }).observe(scene)
  document.addEventListener('visibilitychange', update)
  reduced.addEventListener('change', () => {
    paused = reduced.matches
    update()
  })
  update()
}
