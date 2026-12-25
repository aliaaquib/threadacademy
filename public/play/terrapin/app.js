{
const { countries, places } = DATA, { subjects, types } = GAME
const $ = id => document.getElementById(id)
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e }
const T = (en, gaps) => LANG.t(en, gaps)
const kindOf = s => subjects[s].of ? 'countries' : s
const calm = matchMedia('(prefers-reduced-motion: reduce)')

/* ---------- saved in this browser ---------- */
// The keys keep the site's first name, so scores and lists survive the change to Terrapin.
const store = {
  get(key, or) { try { return JSON.parse(localStorage.getItem('whereabouts:' + key)) ?? or } catch { return or } },
  set(key, v) { try { localStorage.setItem('whereabouts:' + key, JSON.stringify(v)) } catch { /* storage blocked: play on without it */ } },
  keys() { try { return Object.keys(localStorage).filter(k => k.startsWith('whereabouts:')).map(k => k.slice(12)) } catch { return [] } },
  drop(key) { try { localStorage.removeItem('whereabouts:' + key) } catch { /* nothing saved */ } },
}
const settings = { theme: 'porcelain', confirm: 'both', zoom: 'right', sound: true, info: true, see: 0, cols: 3, ...store.get('settings', {}) }
const stats = store.get('stats', { games: {}, asked: {}, right: {}, items: {} })
let lists = store.get('lists', [])
const history = (s, i) => stats.items[`${s}:${i.id}`] ?? ''
function record(s, i, ok) {
  stats.asked[s] = (stats.asked[s] ?? 0) + 1
  if (ok) stats.right[s] = (stats.right[s] ?? 0) + 1
  stats.items[`${s}:${i.id}`] = (history(s, i) + (ok ? 1 : 0)).slice(-10)
  store.set('stats', stats)
}
// Scores from the first version were kept under these names.
const OLD = { 'countries-find': 'find', 'countries-outline': 'outline' }
const bestKey = c => `best:${c.subject}|${c.type}|${c.region}|${c.len}`
const readBest = c => store.get(bestKey(c)) ?? (OLD[`${c.subject}-${c.type}`] ? store.get(`${OLD[`${c.subject}-${c.type}`]}-${c.region}-${c.len}`) : null)

/* ---------- pictures ---------- */
// One flag or emblem out of its 14 by 14 sheet.
function picture(c, what = 'flag', label) {
  const i = countries.indexOf(c), e = el('span', { className: what })
  e.style.backgroundPosition = `${i % 14 / 13 * 100}% ${Math.floor(i / 14) / 13 * 100}%`
  if (label) { e.role = 'img'; e.ariaLabel = label }
  return e
}
const small = { type: 'Sphere' }, smallLand = topojson.feature(DATA.small, DATA.small.objects.countries)
const smallBorders = topojson.mesh(DATA.small, DATA.small.objects.countries, (a, b) => a !== b)
function globe(canvas, spin, extra) {
  const size = canvas.clientWidth
  if (!size) return
  const r = Math.min(devicePixelRatio || 1, 2)
  if (canvas.width !== Math.round(size * r)) canvas.width = canvas.height = Math.round(size * r)
  const g = canvas.getContext('2d'), projection = d3.geoOrthographic().rotate(spin).fitExtent([[size * .04, size * .02], [size * .96, size * .94]], small), path = d3.geoPath(projection, g)
  g.setTransform(r, 0, 0, r, 0, 0)
  g.clearRect(0, 0, size, size)
  const [cx, cy] = projection.translate(), R = projection.scale()
  const fill = (geo, style) => { g.beginPath(); path(geo); g.fillStyle = style; g.fill() }
  const stroke = (geo, style, w) => { g.beginPath(); path(geo); g.strokeStyle = style; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke() }
  const sea = g.createRadialGradient(cx - R * .35, cy - R * .45, R * .1, cx, cy, R)
  sea.addColorStop(0, '#eef6d3'); sea.addColorStop(.65, '#d3e4a6'); sea.addColorStop(1, '#b4cc78')
  fill(small, sea)
  extra?.under?.(fill, stroke, path)
  fill(smallLand, '#fff')
  stroke(smallBorders, '#c9d2b6', size > 300 ? .8 : .4)
  extra?.over?.(fill, stroke, path)
  const shade = g.createRadialGradient(cx - R * .35, cy - R * .4, R * .1, cx, cy, R * 1.02)
  shade.addColorStop(0, '#526d0000'); shade.addColorStop(.6, '#526d0008'); shade.addColorStop(1, '#526d0052')
  fill(small, shade)
  return projection
}

const svgIcon = (d, name = '') => { const t = el('template', { innerHTML: `<svg class="icon ${name}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>` }); return t.content.firstChild }
const ICON = {
  back: '<path d="M15 5 8 12l7 7"/>',
  gear: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/>',
  brush: '<path d="M20 4 10.5 13.5M8 13a3.5 3.5 0 0 1 3.5 3.5C11.5 19 9 20 4 20c1.5-1 1-2 1-3.5A3.3 3.3 0 0 1 8 13Z"/>',
  chart: '<path d="M5 20v-7M12 20V4M19 20v-11"/>',
  find: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5.5 5.5"/>',
  eliminate: '<circle cx="12" cy="12" r="8.5"/><path d="M8 12h8"/>',
  six: '<path d="M3 5h8v3.5H3zM13 5h8v3.5h-8zM3 10.3h8v3.5H3zM13 10.3h8v3.5h-8zM3 15.6h8v3.5H3zM13 15.6h8v3.5h-8z"/>',
  spelling: '<path d="m3 17 4-10 4 10M4.5 13.5h5M14 7v10M14 12h3.5a2.5 2.5 0 0 1 0 5H14M14 7h3a2.5 2.5 0 0 1 0 5"/>',
  training: '<path d="M12 5 2 9.5l10 4.5 10-4.5zM6 11.5V16c2 2.5 10 2.5 12 0v-4.5M22 9.5V15"/>',
  group: '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>',
  outline: '<path stroke-dasharray="2.5 3" d="M6 5l5 1 4-2 4 4-1 5 2 4-6 3-4-2-5 1-2-5 2-4z"/>',
  custom: '<path d="m4 6 1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17M12 6.5h8M12 12.5h8M12 18.5h8"/>',
  add: '<path d="M12 5v14M5 12h14"/>',
  help: '<path d="M8.5 9a3.5 3.5 0 1 1 5 3.2c-1 .5-1.5 1.1-1.5 2.3M12 18.5v.1"/>',
  speak: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
  2: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
  3: '<path d="M3 3h5v5H3zM9.5 3h5v5h-5zM16 3h5v5h-5zM3 9.5h5v5H3zM9.5 9.5h5v5h-5zM16 9.5h5v5h-5zM3 16h5v5H3zM9.5 16h5v5h-5zM16 16h5v5h-5z"/>',
  move: '<path d="M12 3v18M3 12h18M12 3 9.5 5.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5"/>',
  zoom: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5.5 5.5M8 10.5h5M10.5 8v5"/>',
  tap: '<circle cx="12" cy="12" r="2.5"/><circle cx="12" cy="12" r="8" stroke-dasharray="3 3"/>',
  tick: '<path d="m5 12.5 4.5 4.5L19 7"/>',
}
const icon = name => svgIcon(ICON[name], 'i-' + name)
for (const [id, name] of [['back', 'back'], ['pause', 'back'], ['help', 'help'], ['world-options', 'gear'], ['world-search', 'find']]) $(id).append(icon(name))
document.querySelectorAll('#menu nav a:not(.go)').forEach(a => a.append(icon('back')))
document.querySelectorAll('.corner a').forEach((a, i) => a.append(icon(['gear', 'chart', 'brush'][i])))

/* ---------- map ---------- */
const map = createMap($('map'), { insets, onPick: id => view === 'world' ? inspect(id) : pick(id), onMove: ruler })
$('in').onclick = () => map.zoomBy(2)
$('out').onclick = () => map.zoomBy(.5)
// How much of the map the panels cover on each side.
function insets() {
  const box = $('stage').getBoundingClientRect(), wide = box.width > 800, no = { top: 0, right: 0, bottom: 0, left: 0 }
  if (view === 'play') return { ...no, top: Math.max(...['.hud', '.news'].map(q => document.querySelector(q).getBoundingClientRect().bottom)) - box.top, bottom: box.bottom - $('dock').getBoundingClientRect().top }
  const panel = document.querySelector('.panel:not([hidden])')
  if (!panel) return no
  const p = panel.getBoundingClientRect()
  return wide ? { ...no, left: p.right - box.left } : { ...no, bottom: box.bottom - p.top }
}
function ruler() {
  if (view !== 'world') return
  const most = map.across(120)
  if (!(most > 0)) return
  const unit = 10 ** Math.floor(Math.log10(most)), km = [5, 2, 1].find(n => n * unit <= most) * unit
  $('ruler').firstChild.style.width = 120 * km / most + 'px'
  $('ruler').lastChild.textContent = T('{n} km', { n: LANG.num(km) })
}

/* ---------- regions and levels ---------- */
const SHORT = { World: 'Whole world', Americas: 'America', 'European Union': 'EU', custom: 'Custom list', 'Red and blue flags': 'red-blue', 'British-style flags': 'British', 'Red and white flags': 'red-white', 'Red and black flags': 'red-black', 'Yellow and green flags': 'yellow-green' }
const regionName = r => r.startsWith('list:') ? lists.find(l => l.id === r)?.name ?? T('Deleted list') : T(SHORT[r] ?? r.replace(/ Ocean$/, ''))
const inRegion = region => {
  const own = region.startsWith('list:') && lists.find(l => l.id === region)
  return own ? i => own.ids.includes(i.id) : i => i.in.includes(region)
}
const geo = { lat: i => map.middle(i.id)[1], size: i => d3.geoArea(map.shape(i.id)) }
// A level is a tile that starts a round. The similar flags have one for each kind of flag.
const levelsOf = (s, t, r) => (r === 'Similar' ? GAME.similar : [r]).flatMap(region => {
  const found = GAME.levels(s, t, region, GAME.pool(DATA, s, t, inRegion(region)), geo)
  return (r === 'Similar' ? found.slice(-1) : found).map(l => ({ ...l, subject: s, type: t, region, len: l.id, name: r === 'Similar' ? SHORT[region] : l.name })) // in English, for T
})
const once = fn => { const seen = {}; return (...a) => seen[a] ??= fn(...a) }
const fixedLevels = once(levelsOf) // everything but the player's own lists stays the same
const regionsOf = once((s, t) => t === 'group' ? GAME.groups : subjects[s].regions.filter(r => r === 'custom' || fixedLevels(s, t, r).at(-1).pool.length >= 4))
const listsOf = s => lists.filter(l => l.kind === kindOf(s))
// How far along the player is, from 0 to 1: the average of the best scores below a tile.
const share = l => { const b = readBest(l); return b ? b.right / b.total : 0 }
const regionShare = (s, t, r) => r === 'custom' ? 0 : d3.mean(r.startsWith('list:') ? levelsOf(s, t, r) : fixedLevels(s, t, r), share)
const typeShare = (s, t) => d3.mean(regionsOf(s, t).filter(r => r !== 'custom'), r => regionShare(s, t, r))
const subjectShare = s => d3.mean(subjects[s].types, t => typeShare(s, t))

/* ---------- screens ---------- */
const TITLES = { start: 'Select mode', world: 'View world', scores: 'Best scores', stats: 'Statistics', credits: 'Credits', settings: 'Settings', themes: 'Choose map theme', done: 'Game finished' }
const STAGED = ['play', 'done', 'world']
let view = 'menu', step = [], before = 'menu'
function show(next) {
  if (view === 'play' && next !== 'play') g = null
  view = next
  for (const id of ['menu', 'start', 'scores', 'stats', 'credits', 'settings', 'themes', ...STAGED]) $(id).hidden = id !== next
  $('stage').hidden = !STAGED.includes(next)
  $('ruler').hidden = document.querySelector('.tools').hidden = next !== 'world'
  document.querySelector('.top').hidden = ['menu', 'play'].includes(next)
  document.body.dataset.view = next
  document.body.classList.remove('asking')
  $('title').textContent = T(TITLES[next] ?? '')
  map.names(next === 'world' && $('show-names').checked)
  scrollTo(0, 0)
}
const SCREENS = { start: openPicker, world: openWorld, scores: openScores, stats: openStats, credits: () => show('credits'), settings: openSettings, themes: openThemes }
function route() {
  let parts
  try { parts = location.hash.slice(1).split('/').map(decodeURIComponent) } catch { parts = [] }
  before = view
  if (parts[0] === 'explore') openWorld() // the name in earlier versions
  else if (subjects[parts[0]]) openPicker(parts)
  else if (Object.hasOwn(SCREENS, parts[0])) SCREENS[parts[0]](parts.slice(1))
  else openMenu()
}
addEventListener('hashchange', route)
const go = name => { const to = '#' + name.split('/').map(encodeURIComponent).join('/'); if (location.hash === to) route(); else location.hash = to }
$('back').onclick = () => {
  if (view === 'done') go(home)
  else if (view === 'start' && step.length) go(['start', ...step.slice(0, -1), ...(step[2]?.startsWith('list:') ? ['custom'] : [])].join('/'))
  else go(view === 'themes' && before === 'settings' ? 'settings' : 'menu')
}

/* ---------- main menu ---------- */
// The globe turns slowly and names the well-known country at its middle. Drag it to spin it, tap a country to bring that one round.
let turn = -14, tilt = -18, goal = null, hold = 0, drag = null, guest = null, lastFrame = 0, drawn = '', loop, sphere
const lands = new Map(smallLand.features.map(f => [f.id, f]))
const famous = countries.filter(c => c.pop > 3e7 && lands.has(c.id))
function spin(now) {
  if (view !== 'menu') return
  loop = requestAnimationFrame(spin)
  const past = Math.min(60, now - lastFrame)
  if (past < 30) return
  lastFrame = now
  if (now > hold) goal = null
  if (goal) { const k = calm.matches ? 1 : .16; turn += (goal[0] - turn) * k; tilt += (goal[1] - tilt) * k }
  else {
    if (!drag && now > hold && !calm.matches) { turn += past * .005; tilt += (-18 - tilt) * .04 }
    guest = d3.least(famous, c => d3.geoDistance(map.middle(c.id), [-turn, -tilt]))
  }
  const c = $('globe'), look = [turn.toFixed(2), tilt.toFixed(2), guest.id, c.clientWidth].join()
  if (look === drawn) return
  drawn = look
  sphere = globe(c, [turn, tilt], { over: (fill, stroke) => { fill(lands.get(guest.id), '#d8ff3e'); stroke(lands.get(guest.id), '#526d00', 1.6) } })
  if ($('pin').dataset.id !== guest.id) { $('pin').dataset.id = guest.id; $('pin').replaceChildren(picture(guest), guest.name) }
  const [x, y] = sphere(map.middle(guest.id))
  $('pin').style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`
}
function openMenu() { show('menu'); cancelAnimationFrame(loop); loop = requestAnimationFrame(spin) }
$('globe').onpointerdown = e => { drag = { x: e.clientX, y: e.clientY, turn, tilt, far: 0 }; goal = null; e.target.setPointerCapture(e.pointerId) }
$('globe').onpointermove = e => {
  if (!drag) return
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y, k = 57 / sphere.scale()
  drag.far = Math.max(drag.far, Math.hypot(dx, dy))
  turn = drag.turn + dx * k
  tilt = Math.max(-60, Math.min(60, drag.tilt - dy * k))
}
$('globe').onpointerup = e => {
  if (!drag) return
  const tapped = drag.far < 6
  drag = null
  hold = performance.now() + 5000
  const at = tapped && sphere.invert([e.offsetX, e.offsetY]), c = at && countries.find(c => lands.has(c.id) && d3.geoContains(lands.get(c.id), at))
  if (!c) return
  const [x, y] = map.middle(c.id)
  guest = c
  goal = [turn + ((-x - turn) % 360 + 540) % 360 - 180, Math.max(-60, Math.min(60, -y))]
}
$('globe').onpointercancel = () => { drag = null }
addEventListener('resize', () => { if (view === 'start') drawTiles() })

/* ---------- choosing a round, one step at a time ---------- */

// Where each subject's little globe is turned to, and what is drawn on it.
const layer = k => map.layer(k), dotAt = (p, r) => d3.geoCircle().center(p).radius(r)()
const ART = {
  countries: [[-15, -45], { over: (fill, stroke) => smallLand.features.forEach((f, i) => i % 3 === 0 && fill(f, i % 2 ? '#d8ff3e' : '#a9c734')) }],
  capitals: [[-12, -48], { over: fill => places.cities.filter(c => c.in.includes('Capital cities')).forEach(c => { fill(dotAt(c.at, 3), '#171914'); fill(dotAt(c.at, 1.4), '#d8ff3e') }) }],
  cities: [[-110, -28], { over: fill => places.cities.forEach(c => fill(dotAt(c.at, c.fame < 40 ? 3 : 1.6), c.fame < 40 ? '#171914' : '#8aa91c')) }],
  seas: [[-15, -40], { under: fill => layer('seas').forEach((f, i) => !/ocean$/.test(f.id) && fill(f, ['#8aa91c', '#b9d64a', '#d8ff3e'][i % 3])) }],
  rivers: [[60, 5], { over: (fill, stroke) => layer('rivers').forEach(f => stroke(f, '#526d00', 1.8)) }],
  lakes: [[88, -48], { over: (fill, stroke) => layer('lakes').forEach(f => { fill(f, '#526d00'); stroke(f, '#526d00', 1.6) }) }],
  mountains: [[-82, -34], { over: fill => { layer('mountains').forEach(f => f.geometry.type !== 'Point' && fill(f, '#a9c734')); places.mountains.forEach(m => m.at && fill(dotAt(m.at, 1.6), '#171914')) } }],
  deserts: [[-18, -20], { over: fill => layer('deserts').forEach(f => fill(f, '#d8ff3e')) }],
  islands: [[-120, -8], { over: fill => layer('islands').forEach(f => fill(f, '#8aa91c')) }],
  trenches: [[-150, -12], { over: (fill, stroke) => layer('trenches').forEach(f => stroke(f, '#171914', 3)) }],
  currents: [[45, -35], { over: (fill, stroke) => layer('currents').forEach((f, i) => stroke(f, places.currents[i].tone === 'c' ? '#2f7f9e' : '#e06a3b', 2.4)) }],
  winds: [[-8, -36], { over: (fill, stroke) => layer('winds').forEach((f, i) => stroke(f, places.winds[i].tone === 'c' ? '#2f7f9e' : '#e06a3b', 2.4)) }],
}
const code = c => countries.find(x => x.code === c)
const STILL = {
  flags: () => ['jpn', 'bra', 'nor'].map(c => picture(code(c))),
  emblems: () => ['esp', 'mex', 'ken'].map(c => picture(code(c), 'emblem')),
  currencies: () => ['€', '¥', '£', '₹'].map(t => el('b', { textContent: t })),
}
const learned = s => { const all = GAME.items(DATA, s); return all.reduce((n, i) => n + GAME.mastery(history(s, i)), 0) / all.length }
const percent = x => `${Math.round(x * 100)}%`
// A region's globe, turned to its places and with them lit.
function regionArt(s, r) {
  const wet = subjects[s].regions[0] === 'Atlantic Ocean', list = (wet ? places.seas : countries).filter(i => i.in.includes(r)), ids = new Set(list.map(i => i.id))
  const [x, y] = r === 'World' ? [15, 25] : d3.geoCentroid({ type: 'MultiPoint', coordinates: list.map(i => i.id === '643' ? [37, 55] : map.middle(i.id)) })
  const lit = (fill, from) => { for (const f of from) if (ids.has(f.id)) fill(f, wet ? '#8aa91c' : '#c3e835') }
  return [[-x, -y], wet ? { under: fill => lit(fill, layer('seas')) } : { over: (fill, stroke) => { lit(fill, smallLand.features); for (const f of smallLand.features) if (ids.has(f.id)) stroke(f, '#526d00', .5) } }]
}
let art = [] // [canvas, turn, what to draw] of the tiles on screen
function drawTiles() {
  art.forEach(([c, ...how], i) => setTimeout(() => { if (c.isConnected && c.dataset.at !== String(c.clientWidth)) { globe(c, ...how); c.dataset.at = c.clientWidth } }, 20 * i))
}
const canvasOf = how => { const c = el('canvas'); art.push([c, ...how]); return c }
function tile(to, picture, name, part) {
  return el('a', { className: 'tile', href: '#' + ['start', ...to].map(encodeURIComponent).join('/') }, el('span', { className: 'art', ariaHidden: 'true' }, ...picture), el('strong', { textContent: name }), ...(part === null ? [] : meter(part)))
}
function meter(part) {
  const bar = el('i', { className: 'bar', ariaHidden: 'true' }, el('i'))
  bar.firstChild.style.width = percent(part)
  return [bar, el('small', { textContent: percent(part) })]
}
function levelTile(l) {
  const best = readBest(l), races = ['eliminate', 'group'].includes(l.type)
  return el('button', { type: 'button', className: 'tile level', onclick: () => start(l) },
    el('b', { textContent: `${best?.right ?? 0}/${l.n}` }), el('time', { textContent: best?.ms ? GAME.clock(best.ms) : '--', title: T(races ? 'Best time' : 'Time of the best score') }), el('strong', { textContent: T(l.name) }), ...meter(share(l)))
}
function openPicker(parts) {
  // Drops whatever part of the address no longer exists, such as a deleted list.
  let [s, t, r] = parts
  if (!subjects[s]) s = t = r = undefined
  if (!subjects[s]?.types.includes(t)) t = r = undefined
  if (r && !(r.startsWith('list:') ? listsOf(s).some(l => l.id === r) : regionsOf(s, t).includes(r))) r = undefined
  step = [s, t, r].filter(Boolean)
  show('start')
  art = []
  const own = r?.startsWith('list:')
  $('crumbs').replaceChildren(...[s && [T(subjects[s].title), [s]], t && [T(types[t]), [s, t]], r && [regionName(own ? 'custom' : r), [s, t, own ? 'custom' : r]], own && [regionName(r), step]].filter(Boolean)
    .map(([name, to]) => el('li', {}, el('a', { href: '#' + ['start', ...to].map(encodeURIComponent).join('/'), textContent: name }))))
  $('tiles').replaceChildren(...(
    !s ? Object.keys(subjects).map(k => tile([k], STILL[k]?.() ?? [canvasOf(ART[k])], T(subjects[k].title), subjectShare(k)))
    : !t ? subjects[s].types.map(k => tile([s, k], [icon(k)], T(types[k]), typeShare(s, k)))
    : !r ? regionsOf(s, t).map(k => tile([s, t, k], k === 'custom' ? [icon('custom')] : k === 'Similar' ? ['fra', 'nld'].map(c => picture(code(c))) : [canvasOf(regionArt(s, k))], regionName(k), k === 'custom' ? null : regionShare(s, t, k)))
    : r === 'custom' ? [...listsOf(s).map(l => tile([s, t, l.id], [icon('custom')], l.name, regionShare(s, t, l.id))), el('button', { type: 'button', className: 'tile', onclick: () => editList() }, el('span', { className: 'art' }, icon('add')), el('strong', { textContent: T('Add') }))]
    : (own ? levelsOf : fixedLevels)(s, t, r).map(levelTile)))
  ;[...$('tiles').children].forEach((e, i) => { const k = Object.keys(subjects)[i]; if (!s) e.querySelector('.art').classList.add(k); else if (!r && regionsOf(s, t ?? 'find')[i] === 'Similar' && t) e.querySelector('.art').classList.add('flags') })
  $('list-tools').replaceChildren(...(own ? [el('button', { type: 'button', textContent: T('Edit list'), onclick: () => editList(r) }), el('button', { type: 'button', textContent: T('Delete list'), onclick: () => deleteList(r) })] : []))
  columns()
}
function columns() {
  $('tiles').dataset.cols = settings.cols
  $('cols').replaceChildren(icon(settings.cols === 3 ? 2 : 3))
  $('cols').ariaLabel = T(settings.cols === 3 ? 'Show two in a row' : 'Show three in a row')
  drawTiles()
}
$('cols').onclick = () => { settings.cols = settings.cols === 3 ? 2 : 3; store.set('settings', settings); columns() }


/* ---------- your own lists ---------- */
let editing
function editList(id) {
  const old = lists.find(l => l.id === id), kind = kindOf(step[0])
  editing = { id: id ?? 'list:' + Date.now(), kind, ids: new Set(old?.ids) }
  $('list-name').value = old?.name ?? ''
  $('list-search').value = ''
  $('list-items').replaceChildren(...[...(kind === 'countries' ? countries : places[kind])].sort((a, b) => a.name.localeCompare(b.name, LANG.code)).map(i =>
    el('label', {}, el('input', { type: 'checkbox', checked: editing.ids.has(i.id), onchange: e => { editing.ids[e.target.checked ? 'add' : 'delete'](i.id); countList() } }), i.name)))
  countList()
  $('list-editor').showModal()
}
function countList() {
  const n = editing.ids.size
  $('list-count').textContent = n < 6 ? T('{n} chosen. Add at least {more} more to save.', { n, more: 6 - n }) : T('{n} chosen', { n })
  $('list-save').disabled = n < 6
}
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
$('list-search').oninput = e => { const q = plain(e.target.value); for (const l of $('list-items').children) l.hidden = !plain(l.textContent).includes(q) }
$('list-search').onkeydown = e => { if (e.key === 'Enter') e.preventDefault() }
$('list-editor').onclose = e => {
  if (e.target.returnValue !== 'save' || editing.ids.size < 6) return
  lists = [...lists.filter(l => l.id !== editing.id), { id: editing.id, kind: editing.kind, name: $('list-name').value.trim() || T('My list'), ids: [...editing.ids] }]
  store.set('lists', lists)
  go(`start/${step[0]}/${step[1]}/${editing.id}`)
}
$('list-editor').addEventListener('cancel', e => { e.target.returnValue = 'cancel' })
let onYes
function sure(question, yes, then) {
  $('sure-text').textContent = question; $('sure-yes').textContent = yes; onYes = then
  $('sure').returnValue = ''
  $('sure').showModal()
}
$('sure').onclose = e => { if (e.target.returnValue === 'yes') onYes() }
const deleteList = id => sure(T('Delete the list “{name}”?', { name: regionName(id) }), T('Delete list'), () => {
  lists = lists.filter(l => l.id !== id); store.set('lists', lists); go(`start/${step[0]}/${step[1]}/custom`)
})

/* ---------- sound ---------- */
let audio
function sound(...notes) {
  if (!settings.sound) return
  try {
    audio ??= new AudioContext()
    notes.forEach((f, i) => {
      const o = audio.createOscillator(), v = audio.createGain(), t = audio.currentTime + i * .09
      o.frequency.value = f; o.type = 'triangle'
      v.gain.setValueAtTime(.12, t); v.gain.exponentialRampToValueAtTime(.001, t + .22)
      o.connect(v).connect(audio.destination); o.start(t); o.stop(t + .24)
    })
  } catch { /* no audio here */ }
}
const chime = ok => ok ? sound(660, 880) : sound(240, 180)

/* ---------- playing ---------- */
let g = null, home = 'start', level = null
const run = on => { if (on && g.since === null) g.since = performance.now(); else if (!on && g.since !== null) { g.ms += performance.now() - g.since; g.since = null } }
const elapsed = () => g.ms + (g.since === null ? 0 : performance.now() - g.since)
setInterval(() => {
  if (!g) return
  $('time').textContent = GAME.clock(elapsed())
  if (!GAME.timed.includes(g.type) || g.answered) return
  const part = (elapsed() - g.asked) / GAME.LIMIT
  $('limit').firstChild.style.width = Math.min(100, part * 100) + '%'
  if (part >= 1) answer(null)
}, 100)
const taps = () => ['find', 'eliminate', 'training', 'group'].includes(g.type)
const races = () => ['eliminate', 'group'].includes(g.type) // against the clock, with seconds added for mistakes

// `only` is a practice round of the places missed before.
function start(l, only) {
  level = l
  if (!only) home = location.hash.slice(1).split('/').map(decodeURIComponent).join('/')
  const pool = only ?? l.pool
  g = { ...l, pool, practice: !!only, all: GAME.items(DATA, l.subject), i: 0, right: 0, missed: new Set(), got: new Set(), ms: 0, since: null, marks: {}, queue: only ? GAME.shuffle(only) : l.type === 'group' ? pool : GAME.queue(l) }
  g.total = g.queue.length
  show('play')
  $('paused').hidden = true
  $('time').hidden = g.type === 'training'
  $('feedback').replaceChildren()
  ask(true)
}

const valueOf = c => g.subject === 'capitals' ? c.capital : g.subject === 'currencies' ? c.currency : c.name
function question(c) {
  const s = g.subject, { one, of } = subjects[s]
  if (g.type === 'group') return T('Belongs to: {name}', { name: regionName(g.region) })
  if (g.type === 'spelling') return T('Spell the country name')
  if (g.type === 'outline' || (g.type === 'six' && !of)) return T('Select {one} name', { one })
  if (g.type === 'six') return T('Select {one}: {name}', { one: T(one), name: c.name })
  return ['flags', 'emblems'].includes(s) ? T('Find:') : T('Find: {name}', { name: valueOf(c) })
}

function ask(first) {
  const pictured = ['flags', 'emblems'].includes(g.subject), what = g.subject === 'flags' ? 'flag' : 'emblem', c = g.queue[g.i]
  Object.assign(g, { now: c, answered: false, picked: null, tries: 0, asked: elapsed() })
  run(true)
  document.body.classList.toggle('asking', taps())
  $('dock').className = `dock card ${g.type}`
  $('ask').textContent = question(c)
  $('clue').replaceChildren(...(pictured && taps() ? [picture(c, what, T('The picture to find'))] : []))
  $('shape').hidden = g.type !== 'outline'
  if (g.type === 'outline') $('shape').replaceChildren(d3.create('svg').attr('viewBox', '0 0 320 190').attr('role', 'img').attr('aria-label', T('The outline to name')).call(s => s.append('path').attr('d', map.outline(c.id))).node())
  if (!races()) $('feedback').replaceChildren()
  $('fact').replaceChildren()
  $('answers').className = g.type === 'spelling' ? 'spell' : pictured ? 'pictures' : 'words'
  $('limit').hidden = !GAME.timed.includes(g.type)
  $('limit').firstChild.style.width = 0
  if (g.type === 'spelling') speller(c)
  else $('answers').replaceChildren(...(taps() ? [] : options(c, what, pictured)))
  hud()
  buttons()
  if (first) map.set(kindOf(g.subject), g.type === 'group' ? countries : taps() ? g.pool : g.all, g.type === 'group' ? parentOf() : g.region)
  // Points the place out when the question is about it.
  const pointed = ['six', 'spelling'].includes(g.type)
  map.mark(pointed ? { [c.id]: 'sel' } : g.marks)
  if (pointed) map.show(c.id, g.region === 'World' ? 5 : 2.5)
  else if (!first && !races()) map.reset()
  $('ask').focus({ preventScroll: true })
}
// The group quiz shows the whole continent when its members share one, or else the world.
function parentOf() {
  const homes = new Set(g.pool.map(c => c.region))
  return homes.size === 1 ? [...homes][0] : 'World'
}
function hud() {
  $('score').textContent = races() ? '' : T('Points: {n}', { n: g.right })
  $('round').textContent = races() ? T('Left: {n}', { n: g.total - g.got.size }) : T('Round: {n} / {total}', { n: g.i + 1, total: g.total })
}
function buttons() {
  const next = $('next'), aside = $('aside'), open = !g.answered, group = g.type === 'group'
  aside.hidden = !open || !['eliminate', 'training', 'group'].includes(g.type)
  aside.textContent = T({ eliminate: 'Skip', training: 'Show answer', group: 'No' }[g.type] ?? '')
  aside.disabled = group && !g.picked
  next.hidden = open && !taps()
  next.disabled = open && (!g.picked || (settings.confirm === 'second' && !group))
  next.textContent = T(open ? (group ? 'Yes' : settings.confirm === 'second' && g.picked ? 'Tap it again' : 'Confirm') : g.i + 1 >= g.total ? 'Finish' : 'Next')
  $('moves').hidden = next.hidden && aside.hidden
}
const focusNext = () => $('next').focus({ preventScroll: true, focusVisible: false })

function options(c, what, pictured) {
  return GAME.options(g.subject, c, g.all).map((o, n) => {
    const b = el('button', { type: 'button', onclick: () => answer(o) }, ...(pictured ? [picture(o, what, T('Option {n}', { n: n + 1 }))] : [valueOf(o)]))
    b.dataset.id = o.id
    return b
  })
}

/* spelling: a row of slots to fill from a tray of letters */
function speller(c) {
  const word = GAME.chars(c.name), slots = word.map((ch, at) => GAME.letter(ch) ? at : -1).filter(at => at >= 0)
  Object.assign(g, { word, slots, tray: GAME.tiles(c.name), filled: slots.map(() => null), cursor: 0 })
  spellNow()
}
function spellNow(ok) {
  const parts = [[]]
  g.word.forEach((ch, at) => {
    const n = g.slots.indexOf(at)
    if (ch === ' ') parts.push([])
    else if (n < 0) parts.at(-1).push(el('i', { textContent: ch }))
    else parts.at(-1).push(el('button', { type: 'button', disabled: g.answered, className: g.answered ? (ok ? 'right' : 'lost') : n === g.cursor ? 'next' : '', ariaLabel: g.filled[n] === null ? T('Letter {n}, empty', { n: n + 1 }) : T('Letter {n}, {letter}', { n: n + 1, letter: g.tray[g.filled[n]] }), textContent: ok ? ch : g.tray[g.filled[n]] ?? '', onclick: () => { g.cursor = n; g.filled[n] = null; spellNow() } }))
  })
  $('answers').replaceChildren(el('div', { className: 'slots' }, ...parts.map(p => el('span', {}, ...p))), ...(g.answered ? [] : [el('div', { className: 'keys' },
    ...g.tray.map((l, k) => g.filled.includes(k) ? el('i') : el('button', { type: 'button', textContent: l, onclick: () => put(k) })),
    el('button', { type: 'button', className: 'done', ariaLabel: T('Check the spelling'), onclick: check }, icon('tick')))]))
}
function put(k) {
  g.filled[g.cursor] = k
  const free = n => g.filled[n] === null, all = d3.range(g.slots.length)
  g.cursor = all.find(n => n > g.cursor && free(n)) ?? all.find(free) ?? g.cursor
  spellNow()
}
function check() {
  const ok = g.slots.every((at, n) => g.tray[g.filled[n]] === GAME.letter(g.word[at]))
  answer(ok ? g.now : null)
  spellNow(ok)
}
addEventListener('keydown', e => {
  if (!g || g.answered || !$('paused').hidden || document.querySelector('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey) return
  if (g.type === 'spelling') {
    if (e.key.length === 1 && GAME.letter(e.key)) { const k = g.tray.findIndex((l, n) => l === GAME.letter(e.key) && !g.filled.includes(n)); if (k >= 0) put(k) }
    else if (e.key === 'Backspace') { if (g.filled[g.cursor] === null && g.cursor) g.cursor--; g.filled[g.cursor] = null; spellNow() }
    else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') { e.preventDefault(); check() }
  } else if (/^[1-6]$/.test(e.key)) $('answers').children[e.key - 1]?.click()
})

const itemOf = id => g.all.find(i => i.id === id)
function pick(id) {
  if (!g || view !== 'play' || g.answered || !taps() || g.marks[id]) return
  if (g.picked === id && settings.confirm !== 'button' && g.type !== 'group') return answer(itemOf(id))
  g.picked = id
  map.mark({ ...g.marks, [id]: 'sel' })
  buttons()
  if (!$('next').disabled) focusNext()
}
function tell(kind, title, ...notes) {
  $('feedback').replaceChildren(el('strong', { className: kind, textContent: title }), ...notes.filter(Boolean).map(n => el('span', { textContent: n })))
}

function answer(o) {
  if (!g || g.answered) return
  let c = g.now
  const ok = !!o && GAME.value(g.subject, o) === GAME.value(g.subject, c)
  // Another country with the same currency or flag was tapped: that is the one found.
  if (ok && o !== c && taps()) {
    const at = g.queue.indexOf(o, g.i)
    if (at > 0) g.queue[at] = c
    c = g.now = g.queue[g.i] = o
  }
  if (!g.tries) record(g.subject, c, ok)
  chime(ok)
  const chosen = o && !ok && T('You selected: {name}', { name: taps() ? o.name : ['flags', 'emblems'].includes(g.subject) ? T('the {one} of {name}', { one: subjects[g.subject].one, name: o.name }) : valueOf(o) })
  if (g.type === 'eliminate') return cleared(c, ok, chosen)
  if (!ok) g.missed.add(c)
  if (g.type === 'training' && o && !ok) { // the same question again
    g.tries++; g.picked = null
    map.mark({ [o.id]: 'wrong' })
    tell('bad', T('Wrong!'), chosen)
    return buttons()
  }
  g.answered = true
  run(false)
  document.body.classList.remove('asking')
  if (ok && !g.tries) g.right++
  map.mark({ [c.id]: 'right', ...(o && !ok ? { [o.id]: 'wrong' } : {}) })
  for (const b of g.type === 'spelling' ? [] : $('answers').children) {
    b.disabled = true
    if (b.dataset.id === c.id) b.className = 'right'
    else if (o && b.dataset.id === o.id) b.className = 'wrong'
  }
  const named = g.type === 'find' && g.subject !== 'flags' && g.subject !== 'emblems', shown = g.type === 'training'
  tell(ok ? 'good' : 'bad', T(ok ? 'Correct!' : shown ? 'The answer' : o || g.type === 'spelling' ? 'Wrong!' : 'Time’s up!'), chosen, !ok && !named && !(pictured6() && o) && T('Answer: {name}', { name: taps() || pictured6() ? c.name : valueOf(c) }))
  // As in the original, a wrong tap on the map doesn't open the card.
  if (settings.info && (ok || g.type !== 'find')) $('fact').replaceChildren(...card(c))
  $('shape').hidden = true
  hud()
  buttons()
  focusNext()
  map.show(c.id)
}
const pictured6 = () => g.type === 'six' && ['flags', 'emblems'].includes(g.subject)

function fine() { g.ms += GAME.PENALTY; return T('+ {n} seconds', { n: GAME.PENALTY / 1000 }) }
function cleared(c, ok, chosen) {
  if (ok) { g.got.add(c); g.marks[c.id] = 'gone'; g.i++; tell('good', T('Correct!'), c.name) }
  else { g.missed.add(c); tell('bad', T('Wrong!'), chosen, fine()); skip() }
  if (g.i >= g.total) return finish()
  ask()
}
const skip = () => g.queue.push(...g.queue.splice(g.i, 1))
function belongs(yes) {
  const c = itemOf(g.picked), member = g.pool.includes(c), ok = yes === member
  chime(ok)
  g.picked = null
  if (member) record('countries', c, ok)
  if (!member) g.marks[c.id] = 'out'
  else if (ok) { g.marks[c.id] = 'right'; g.got.add(c) }
  if (ok) tell('good', T('Correct!'), c.name); else { g.missed.add(c); tell('bad', T('Wrong!'), c.name, fine()) }
  map.mark(g.marks)
  hud()
  buttons()
  if (g.got.size === g.total) finish()
}

function onward() { if (++g.i < g.total) ask(); else finish() }
$('next').onclick = () => {
  if (!g) return
  if (g.answered) onward()
  else if (g.type === 'group') belongs(true)
  else if (g.picked) answer(itemOf(g.picked))
}
$('aside').onclick = () => {
  if (g.type === 'group') belongs(false)
  else if (g.type === 'eliminate') { $('feedback').replaceChildren(); skip(); ask() }
  else answer(null)
}
// After picking one of six, a tap anywhere goes on.
$('stage').addEventListener('click', e => { if (g?.answered && $('paused').hidden && ['six', 'outline'].includes(g.type) && !e.target.closest('button')) onward() })

function pause() {
  if (!g || !$('paused').hidden) return
  g.wasOn = g.since !== null
  run(false)
  $('paused').hidden = false
  $('resume').focus()
}
$('pause').onclick = pause
document.addEventListener('visibilitychange', () => { if (document.hidden) pause() })
$('resume').onclick = () => { $('paused').hidden = true; if (g.wasOn) run(true); $('ask').focus() }
$('end').onclick = () => go(home)
$('help').onclick = () => $('how').showModal()
$('how-list').append(...[['move', 'Drag the map to move it.'], ['zoom', 'Pinch, scroll or use the + and − buttons to zoom.'], ['tap', 'Tap a place to select it.'], ['tick', 'Tap it again or press Confirm to answer.'], ['back', 'The arrow pauses the round. The clock stops too.']].map(([i, t]) => el('li', {}, icon(i), t)))

// A place's picture, name and facts.
function facts(c) {
  if (!c.capital) return Object.entries(c.facts).map(([k, v]) => [T(k), LANG.fact(v)])
  const much = c.pop < 1e6 ? LANG.num(+c.pop.toPrecision(2)) : T('{n} million', { n: LANG.num(+(c.pop / 1e6).toPrecision(3)) })
  return [['Capital', c.capital], ['Population', T('about {n}', { n: much })], ['Area', T('{n} km²', { n: LANG.num(c.area) })], ['Currency', c.currency], ['Languages', c.languages]].map(([k, v]) => [T(k), v])
}
function card(c) {
  // Few devices have a Kyrgyz voice, and another language's voice would only mangle the name.
  const voiced = 'speechSynthesis' in window && (LANG.code !== 'ky' || speechSynthesis.getVoices().some(v => v.lang.startsWith('ky')))
  const say = voiced && el('button', { type: 'button', ariaLabel: T('Hear “{name}”', { name: c.name }), onclick: () => { speechSynthesis.cancel(); speechSynthesis.speak(Object.assign(new SpeechSynthesisUtterance(c.name), { lang: LANG.code })) } }, icon('speak'))
  return [...(c.capital ? [picture(c, g?.subject === 'emblems' ? 'emblem' : 'flag')] : []), el('h2', {}, el('span', { textContent: c.name }), ...(say ? [say] : [])), factList(c)]
}
const factList = c => el('dl', {}, ...facts(c).slice(0, view === 'play' ? 4 : 9).flatMap(([k, v]) => [el('dt', { textContent: k }), el('dd', { textContent: v })]))

/* ---------- results ---------- */
function finish() {
  run(false)
  const c = g, raced = races(), missed = [...c.missed], marks = c.type === 'group' ? c.marks : Object.fromEntries(c.queue.map(x => [x.id, c.missed.has(x) ? 'wrong' : 'right']))
  stats.games[c.subject] = (stats.games[c.subject] ?? 0) + 1
  store.set('stats', stats)
  // A race is only over when everything is found, so its best score is all of them in the best time.
  const r = { right: raced ? c.total : c.right, total: c.total, ms: c.type === 'training' ? 0 : c.ms }, old = readBest(c), best = !c.practice && r.right > 0 && GAME.beats(r, old)
  if (best) store.set(bestKey(c), r)
  $('done-what').textContent = [T(subjects[c.subject].title), T(types[c.type]), home.split('/')[3] === 'Similar' ? T('Similar') : regionName(c.region), T(c.practice ? 'practice' : c.name)].join(' › ')
  $('result').replaceChildren(...[...(raced ? [['Wrong answers', missed.length]] : [['Your score', `${r.right} / ${r.total}`], ['Correct answers ratio', `${(r.right / r.total * 100).toFixed(1)} %`]]), ...(r.ms ? [['Your time', `${GAME.clock(r.ms)}`]] : [])]
    .map(([k, v]) => el('div', {}, el('dt', { textContent: T(k) }), el('dd', { textContent: v }))))
  $('record').textContent = best ? T('New best score!') : c.practice ? T('Practice rounds don’t change your best scores.') : old ? T(old.ms ? 'Best score: {right} / {total} in {time}' : 'Best score: {right} / {total}', { ...old, time: GAME.clock(old.ms ?? 0) }) : ''
  $('record').className = best ? 'best' : ''
  show('done')
  $('done').scrollTop = 0
  $('retry').hidden = !missed.length || c.type === 'group'
  $('retry').onclick = () => start(level, missed)
  $('missed').replaceChildren(...(missed.length ? [el('h2', { textContent: T('Ones to learn') }), el('ul', { className: 'places' }, ...missed.map(row))] : []))
  map.set(kindOf(c.subject), c.type === 'group' ? countries : c.queue, c.region)
  map.mark(marks)
  $('title').focus({ preventScroll: true })
  chime(raced || r.right > r.total / 2)
}
const row = c => el('li', {}, ...(c.capital ? [picture(c)] : []), el('div', {}, el('b', { textContent: c.name }), el('small', { textContent: c.capital ?? facts(c).map(f => f[1]).join(', ') })))
$('again').onclick = () => start(level)

/* ---------- view world ---------- */
let looking = null
$('world-kind').append(...Object.keys(subjects).filter(s => !subjects[s].of).map(s => el('option', { value: s, textContent: subjects[s].title })))
$('world-group').append(...['World', 'Caribbean', ...GAME.groups, 'Former USSR'].map(r => el('option', { value: r, textContent: r === 'World' ? 'All' : SHORT[r] ?? r })))
const exploring = () => $('world-kind').value
const explored = () => GAME.items(DATA, exploring()).filter(i => exploring() !== 'countries' || i.in.includes($('world-group').value))
function openWorld() { show('world'); changeView() }
function changeView() {
  looking = null
  $('search').value = ''
  $('group-field').hidden = exploring() !== 'countries'
  $('info').replaceChildren()
  panel()
  map.set(exploring(), explored(), exploring() === 'countries' ? $('world-group').value : 'World')
  shade()
  search()
}
// The side panel holds the options, the list and the place just tapped, and hides when it has none of them.
function panel() {
  $('world').hidden = $('options').hidden && $('listing').hidden && !looking
  $('world-options').ariaExpanded = !$('options').hidden
  $('world-search').ariaExpanded = $('show-list').checked = !$('listing').hidden
}
$('world-options').onclick = () => { $('options').hidden = !$('options').hidden; panel() }
$('world-search').onclick = () => { $('listing').hidden = !$('listing').hidden; panel(); if (!$('listing').hidden) $('search').focus() }
$('show-list').onchange = e => { $('listing').hidden = !e.target.checked; panel() }
function shade() {
  const on = $('show-known').checked
  $('known-key').hidden = !on
  map.mark({ ...(on ? Object.fromEntries(explored().map(i => [i.id, 'm' + Math.min(3, Math.ceil(GAME.mastery(history(exploring(), i)) * 3))])) : {}), ...(looking ? { [looking]: 'sel' } : {}) })
}
function search() {
  const q = plain($('search').value)
  $('found').replaceChildren(...explored().filter(i => plain(i.name).includes(q)).sort((a, b) => a.name.localeCompare(b.name, LANG.code)).map(i => el('li', {}, el('button', { type: 'button', textContent: i.name, onclick: () => inspect(i.id) }))))
}
$('world-kind').onchange = $('world-group').onchange = changeView
$('search').oninput = search
$('show-names').onchange = e => map.names(e.target.checked)
$('show-known').onchange = shade
function inspect(id) {
  const c = explored().find(i => i.id === id), groups = c.capital ? c.in.filter(r => ['Caribbean', 'Former USSR', ...GAME.groups].includes(r)).map(regionName) : []
  looking = id
  $('info').replaceChildren(el('button', { type: 'button', className: 'close', textContent: '×', ariaLabel: T('Close'), onclick: () => { looking = null; $('info').replaceChildren(); panel(); shade() } }),
    ...(c.emblem ? [picture(c, 'emblem', T('Emblem of {name}', { name: c.name }))] : []), ...card(c), ...(groups.length ? [el('p', { textContent: T('Belongs to: {name}', { name: groups.join(', ') }) })] : []),
    el('a', { href: `https://${LANG.code}.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(c.name)}`, target: '_blank', rel: 'noopener', textContent: T('Wikipedia') }))
  panel()
  shade()
  $('world').scrollTop = 0
  if (innerWidth <= 800) $('world').scrollTop = $('info').offsetTop - 12
  map.show(id)
}

/* ---------- best scores ---------- */
$('scores-subject').append(...Object.entries(subjects).map(([k, s]) => el('option', { value: k, textContent: s.title })))
function openScores() {
  show('scores')
  const s = $('scores-subject').value, was = $('scores-type').value
  $('scores-type').replaceChildren(...subjects[s].types.map(t => el('option', { value: t, textContent: T(types[t]), selected: t === was })))
  scoreRows()
}
function scoreRows() {
  const s = $('scores-subject').value, t = $('scores-type').value
  $('scores-rows').replaceChildren(...[...regionsOf(s, t).filter(r => r !== 'custom'), ...(t === 'group' ? [] : listsOf(s).map(l => l.id))].flatMap(r => levelsOf(s, t, r).map(l => {
    const b = readBest(l)
    return el('tr', { className: b ? 'played' : '' }, ...[regionName(r), T(l.name), `${b?.right ?? 0}/${l.n}`, b?.ms ? GAME.clock(b.ms) : '--'].map(x => el('td', { textContent: x })))
  })))
}
$('scores-subject').onchange = openScores
$('scores-type').onchange = scoreRows
$('remove').onclick = () => {
  const s = $('scores-subject').value, t = $('scores-type').value, old = OLD[`${s}-${t}`]
  sure(T('Remove your records in {subject}, {type}? This can’t be undone.', { subject: T(subjects[s].title), type: T(types[t]) }), T('Remove records'), () => {
    for (const k of store.keys()) if (k.startsWith(`best:${s}|${t}|`) || (old && k.startsWith(old + '-'))) store.drop(k)
    scoreRows()
  })
}


/* ---------- statistics ---------- */
let statSubject = 'countries'
function openStats() {
  show('stats')
  const sum = o => d3.sum(Object.values(o)), asked = sum(stats.asked), keys = Object.keys(subjects)
  $('totals').replaceChildren(...[[sum(stats.games), 'rounds played'], [asked, 'questions answered'], [asked ? percent(sum(stats.right) / asked) : '0%', 'answered right'], [percent(d3.mean(keys, learned)), 'of everything known']]
    .map(([n, t]) => el('p', {}, el('b', { textContent: typeof n === 'number' ? LANG.num(n) : n }), T(t))))
  $('by-subject').replaceChildren(...keys.map(s => {
    const a = stats.asked[s] ?? 0, k = learned(s)
    const b = el('button', { type: 'button', ariaPressed: String(s === statSubject), onclick: () => { const y = scrollY; statSubject = s; openStats(); scrollTo(0, y); $('by-subject').querySelector('[aria-pressed=true]').focus({ preventScroll: true }) } }, el('span', { textContent: T(subjects[s].title) }), el('i', { className: 'bar' }, el('i')), el('span', { textContent: T('{p} known', { p: percent(k) }) }), el('small', { textContent: a ? T('{p} of {n} right', { p: percent((stats.right[s] ?? 0) / a), n: a }) : T('Not played') }))
    b.querySelector('.bar i').style.width = percent(k)
    return b
  }))
  const subject = T(subjects[statSubject].title).toLowerCase()
  const seen = GAME.items(DATA, statSubject).filter(i => history(statSubject, i)).map(i => { const h = history(statSubject, i); return { i, n: h.length, share: [...h].filter(x => x === '1').length / h.length } })
  const show10 = (id, list) => $(id).replaceChildren(...(list.length ? list.slice(0, 8).map(({ i, share }) => el('li', {}, el('span', { textContent: i.name }), el('b', { textContent: percent(share) }))) : [el('li', { textContent: T('Play {subject} to fill this in.', { subject }) })]))
  $('hard-title').textContent = T('Hardest in {subject}', { subject })
  show10('hardest', seen.filter(x => x.share < 1).sort((a, b) => a.share - b.share || b.n - a.n))
  show10('easiest', seen.filter(x => x.share > 0).sort((a, b) => b.share - a.share || b.n - a.n))
}
$('reset').onclick = () => sure(T('Clear all your statistics and best scores? This can’t be undone.'), T('Clear everything'), () => {
  for (const k of store.keys()) if (!['settings', 'lists', 'chosen'].includes(k)) store.drop(k)
  Object.assign(stats, { games: {}, asked: {}, right: {}, items: {} })
  openStats()
})

/* ---------- settings ---------- */
const THEMES = { porcelain: 'Porcelain', atlantic: 'Atlantic', sand: 'Sandstone', political: 'Political', contrast: 'High contrast' }
const SET = {
  see: [0, 10, 20, 30, 40, 50].map(n => [n, `${n} %`]),
  zoom: [['right', 'Right'], ['left', 'Left'], ['none', 'Hidden']],
  confirm: [['both', 'Both methods'], ['button', 'Button'], ['second', 'Second tap']],
}
function applySettings() {
  store.set('settings', settings)
  Object.assign($('stage').dataset, { map: settings.theme, zoom: settings.zoom })
  $('stage').style.setProperty('--see', settings.see + '%')
}
for (const [k, list] of Object.entries(SET)) {
  $('set-' + k).append(...list.map(([value, textContent]) => el('option', { value, textContent, selected: value === settings[k] })))
  $('set-' + k).onchange = e => { settings[k] = k === 'see' ? +e.target.value : e.target.value; applySettings() }
}
for (const k of ['sound', 'info']) { $('set-' + k).checked = settings[k]; $('set-' + k).onchange = e => { settings[k] = e.target.checked; applySettings() } }
function openSettings() { show('settings'); $('theme-now').textContent = T(THEMES[settings.theme]) }
function openThemes() {
  show('themes')
  const flat = d3.geoPath(d3.geoNaturalEarth1().fitExtent([[4, 4], [316, 156]], small))
  $('themes').replaceChildren(...Object.entries(THEMES).map(([k, name]) => {
    const b = el('button', { type: 'button', ariaPressed: String(k === settings.theme), onclick: () => { settings.theme = k; applySettings(); openThemes(); $('themes').querySelector('[aria-pressed=true]').focus() } },
      el('i'), el('span', { textContent: T(name) }))
    b.dataset.map = k
    b.firstChild.replaceWith(d3.create('svg').attr('viewBox', '0 0 320 160').attr('aria-hidden', 'true').call(s => s.append('g').attr('class', 'ground').selectAll('path').data(smallLand.features).join('path').attr('class', (f, i) => `on t${i % 6}`).attr('d', flat)).node())
    return b
  }))
}

/* ---------- language ---------- */
// The page is built in English. These remember that text, so any language can be put over it and taken off again.
const written = [], everything = [...countries.map(c => ['countries', c]), ...Object.entries(places).flatMap(([kind, list]) => list.map(i => [kind, i]))].map(([kind, i]) => [kind, i, { ...i }])
for (const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); walk.nextNode();) {
  const node = walk.currentNode, text = node.data.trim()
  if (/\p{L}/u.test(text) && !node.parentElement.closest('script, #lang')) written.push([t => { node.data = t }, text, node.data.split(text)])
}
for (const name of ['aria-label', 'title', 'placeholder']) for (const e of document.querySelectorAll(`[${name}]`)) written.push([t => e.setAttribute(name, t), e.getAttribute(name), ['', '']])
function speak(code) {
  LANG.at = Math.max(0, LANG.codes.indexOf(code))
  document.documentElement.lang = LANG.code
  for (const [put, text, [before, after]] of written) put(before + T(text) + after)
  for (const [kind, i, en] of everything) {
    i.name = LANG.name(kind, en.name)
    if (en.capital) Object.assign(i, { capital: LANG.name('capitals', en.capital), currency: LANG.name('currencies', en.currency), languages: en.languages.split(', ').map(l => LANG.name('languages', l)).join(', ') })
  }
  $('lang').value = LANG.code
  $('lang-now').textContent = { ky: 'KG' }[LANG.code] ?? LANG.code.toUpperCase()
  delete $('pin').dataset.id
  drawn = '' // the globe's name tag
}
$('lang').onchange = e => { settings.lang = e.target.value; applySettings(); speak(settings.lang) }

applySettings()
speak(settings.lang ?? LANG.pick(navigator.languages))
let size = ''
new ResizeObserver(([e]) => {
  const s = `${Math.round(e.contentRect.width)}x${Math.round(e.contentRect.height)}`
  if (s === size || !e.contentRect.width) return
  size = s
  map.draw()
  if (g?.answered || ['six', 'spelling'].includes(g?.type)) map.show(g.now.id)
}).observe($('map'))
route()
}
