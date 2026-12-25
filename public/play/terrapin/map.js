// The map: draws a subject's places over the countries, handles zoom, taps, marks and names.
globalThis.createMap = (svgNode, { insets, onPick, onMove }) => {
  const { countries, places, topo, tuvalu, phys, strokes } = DATA
  const ZOOM_MAX = 80
  // Points each continent's view must hold, as [longitude, latitude].
  const VIEW = {
    Europe: [[-22, 36], [-22, 65], [42, 36], [42, 68], [15, 71]],
    Asia: [[28, 40], [45, 12], [95, -10], [140, -8], [145, 45], [85, 54]],
    Africa: [[-18, 15], [52, 12], [20, -35], [10, 37], [50, -25]],
    Americas: [[-125, 55], [-70, -55], [-35, -7], [-60, 60], [-118, 32]],
    Oceania: [[114, -22], [135, 8], [170, 14], [205, 4], [190, -20], [170, -47], [145, -43]],
  }
  VIEW['Eastern Europe'] = VIEW.Europe

  /* ---------- shapes ---------- */
  const land = [...topojson.feature(topo, topo.objects.countries).features.filter(f => f.id !== '010'), tuvalu]
  const known = new Set(countries.map(c => c.id)), shape = new Map()
  for (const f of land) if (known.has(f.id) && !(shape.has(f.id) && d3.geoArea(shape.get(f.id)) > d3.geoArea(f))) shape.set(f.id, f.geometry)
  const layers = Object.fromEntries(Object.keys(phys.objects).map(k => [k, topojson.feature(phys, phys.objects[k]).features]))
  Object.assign(layers, strokes)
  for (const k in layers) for (const f of layers[k]) shape.set(f.id, f.geometry)
  for (const list of Object.values(places)) for (const i of list) if (i.at) shape.set(i.id, { type: 'Point', coordinates: i.at })
  // Six pastel tints, so that no neighbours share one in the Political theme.
  const near = topojson.neighbors(topo.objects.countries.geometries), tint = {}
  topo.objects.countries.geometries.forEach((g, i, all) => {
    const used = near[i].map(j => tint[all[j].id])
    tint[g.id] = [0, 1, 2, 3, 4, 5].find(t => !used.includes(t)) ?? 0
  })

  const once = fn => { const m = new Map(); return id => { if (!m.has(id)) m.set(id, fn(id)); return m.get(id) } }
  const partsOf = g => g.type === 'MultiPolygon' ? g.coordinates.map(coordinates => ({ type: 'Polygon', coordinates })) : [g]
  const core = once(id => d3.greatest(partsOf(shape.get(id)), d3.geoArea))
  const middle = once(id => {
    const g = shape.get(id)
    if (g.type === 'Point') return g.coordinates
    if (!/Line/.test(g.type)) return d3.geoCentroid(core(id))
    const line = g.type === 'LineString' ? g.coordinates : d3.greatest(g.coordinates, c => c.length)
    return line[Math.floor(line.length / 2)]
  })
  // A place without its far-off parts, such as France without French Guiana.
  const mainland = once(id => {
    const g = shape.get(id)
    if (g.type !== 'MultiPolygon') return g
    const hub = middle(id)
    return { type: 'MultiPolygon', coordinates: partsOf(g).filter(p => d3.geoDistance(hub, d3.geoCentroid(p)) < .5).map(p => p.coordinates) }
  })
  const isLine = id => /Line/.test(shape.get(id).type), isPoint = id => shape.get(id).type === 'Point'

  /* ---------- drawing ---------- */
  const svg = d3.select(svgNode)
  svg.append('defs').selectAll('marker').data(['w', 'c', 'n', 'sel', 'right', 'wrong']).join('marker')
    .attr('id', d => 'tip-' + d).attr('class', d => 'tip ' + d).attr('viewBox', '0 0 10 10').attr('refX', 6).attr('refY', 5).attr('orient', 'auto').attr('markerUnits', 'userSpaceOnUse')
    .append('path').attr('d', 'M0 0 10 5 0 10Z')
  const world = svg.append('g')
  const [under, ground, over, dots, names] = ['under', 'ground', 'over', 'dots', 'names'].map(c => world.append('g').attr('class', c))
  const base = ground.selectAll('path').data(land).join('path').attr('class', f => 't' + (tint[f.id] ?? 0)).on('click', (e, f) => tap(f.id))
  let kind = 'countries', items = [], ids = new Set(), region = 'World', marks = {}, naming = false, path, projection, spans = new Map(), dot = 10

  const zoom = d3.zoom().scaleExtent([1, ZOOM_MAX]).on('zoom', e => { world.attr('transform', e.transform); scale(e.transform.k); onMove() }).on('end', label)
  svg.call(zoom).on('dblclick.zoom', null)
  const tap = id => ids.has(id) && onPick(id)

  // Places too small to tap get a dot. It stays tap-sized on screen,
  // except on a phone's world map, where it starts small so dots don't hide the map.
  function scale(k) {
    const size = Math.min(10, dot * k)
    dots.selectAll('circle').attr('r', .6 * size / k).attr('display', i => isPoint(i.id) || spans.get(i.id) * k < size ? null : 'none')
    svg.selectAll('marker').attr('markerWidth', 11 / k).attr('markerHeight', 11 / k)
    names.selectAll('text').attr('font-size', 12 / k)
  }

  function frame() {
    const { width, height } = svgNode.getBoundingClientRect(), i = insets()
    return { width, height, x0: i.left + 16, y0: i.top + 16, x1: width - i.right - 16, y1: height - i.bottom - 16 }
  }
  function project() {
    const f = frame(), box = [[f.x0, f.y0], [Math.max(f.x1, f.x0 + 60), Math.max(f.y1, f.y0 + 60)]]
    const middles = items.map(i => i.id === '643' ? [37, 55] : middle(i.id)) // Russia counts as Moscow
    let points = VIEW[region] && { type: 'MultiPoint', coordinates: kind === 'countries' ? VIEW[region] : [...VIEW[region], ...middles.filter(m => d3.geoDistance(m, d3.geoCentroid({ type: 'MultiPoint', coordinates: VIEW[region] })) < .9)] }, turn = -11
    if (!points && region !== 'World' && items.length) {
      const hub = d3.geoCentroid({ type: 'MultiPoint', coordinates: middles })
      if (d3.max(middles, m => d3.geoDistance(hub, m)) < 1.15) points = { type: 'GeometryCollection', geometries: items.map((i, n) => i.id === '643' || d3.geoArea(core(i.id)) > .1 ? { type: 'Point', coordinates: middles[n] } : core(i.id)) }
      else turn = -hub[0]
    }
    if (points) {
      const [x, y] = d3.geoCentroid(points.type === 'MultiPoint' ? points : { type: 'MultiPoint', coordinates: middles })
      return d3.geoAzimuthalEqualArea().rotate([-x, -y]).clipAngle(100).fitExtent(box, points)
    }
    const at = (x, y) => [((x - turn + 540) % 360) - 180, y]
    return d3.geoNaturalEarth1().rotate([turn, 0]).fitExtent(box, { type: 'MultiPoint', coordinates: [at(-177, 0), at(177, 0), at(-11, 78), at(-11, ['seas', 'currents', 'trenches'].includes(kind) ? -72 : -56)] })
  }
  const smooth = d3.line().curve(d3.curveCatmullRom)
  const drawShape = f => strokes[kind]
    ? (f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates).map(c => split(c.map(p => projection(p))).map(smooth).join('')).join('')
    : path(f)
  // Breaks a line where it would run right across the map's edge.
  function split(points) {
    const out = [[]]
    points.forEach((p, i) => { if (i && Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]) > .5 * projection.scale() * 2) out.push([]); out.at(-1).push(p) })
    return out
  }

  function draw() {
    const { width, height } = svgNode.getBoundingClientRect()
    if (!width || !height) return
    projection = project()
    svg.classed('plain', kind !== 'countries')
    path = d3.geoPath(projection)
    dot = region === 'World' ? Math.min(10, width / 90) : 10
    zoom.extent([[0, 0], [width, height]])
    base.attr('d', path)
    const features = kind === 'countries' ? [] : (layers[kind] ?? []).filter(f => ids.has(f.id)).sort((a, b) => d3.geoArea(b) - d3.geoArea(a))
    const tone = new Map(items.map(i => [i.id, i.tone]))
    under.selectAll('path').data(kind === 'seas' ? features : [], f => f.id).join('path').attr('class', f => 'area sea' + (/ocean$/.test(f.id) ? ' ocean' : '')).attr('d', path).on('click', (e, f) => tap(f.id))
    over.selectAll('path.area').data(kind === 'seas' ? [] : features.filter(f => !isLine(f.id)), f => f.id).join('path').attr('class', 'area ' + kind).attr('d', path).on('click', (e, f) => tap(f.id))
    const lines = features.filter(f => isLine(f.id))
    over.selectAll('path.line').data(lines, f => f.id).join('path').attr('class', f => `line ${kind} ${tone.get(f.id) ?? ''}`).attr('d', drawShape)
    over.selectAll('path.hit').data(lines, f => f.id).join('path').attr('class', 'hit').attr('d', drawShape).on('click', (e, f) => tap(f.id))
      .on('pointerenter', (e, f) => line(f.id).classed('hover', true)).on('pointerleave', (e, f) => line(f.id).classed('hover', false))
    spans = new Map(items.map(i => {
      const [[x0, y0], [x1, y1]] = path.bounds(core(i.id))
      return [i.id, Math.max(x1 - x0, y1 - y0)]
    }))
    dots.selectAll('circle').data(items.filter(i => !isLine(i.id)), i => i.id).join('circle')
      .attr('cx', i => projection(middle(i.id))[0]).attr('cy', i => projection(middle(i.id))[1]).on('click', (e, i) => tap(i.id))
    paint()
    svg.interrupt().call(zoom.transform, d3.zoomIdentity)
    scale(1)
  }
  const line = id => over.selectAll('path.line').filter(f => f.id === id)

  function paint() {
    for (const set of [base, under.selectAll('path'), over.selectAll('path'), dots.selectAll('circle')]) {
      set.classed('on', d => ids.has(d.id))
      for (const cls of ['sel', 'right', 'wrong', 'gone', 'out', 'm0', 'm1', 'm2', 'm3']) set.classed(cls, d => marks[d.id] === cls)
    }
    over.selectAll('path.line').attr('marker-end', f => strokes[kind] && kind !== 'trenches' && marks[f.id] !== 'gone'
      ? `url(#tip-${['sel', 'right', 'wrong'].includes(marks[f.id]) ? marks[f.id] : items.find(i => i.id === f.id)?.tone ?? 'n'})` : null)
    label()
  }

  // Writes as many names as fit without touching, biggest or best known first.
  function label() {
    if (!naming || !projection) { names.selectAll('text').remove(); return }
    const t = d3.zoomTransform(svgNode), f = frame(), taken = [], show = []
    for (const i of [...items].sort((a, b) => (b.area ?? 0) - (a.area ?? 0) || a.fame - b.fame)) {
      const p = projection(middle(i.id)), [x, y] = t.apply(p), w = i.name.length * 3.6 + 4
      const small = isPoint(i.id) || spans.get(i.id) * t.k < 24, dy = small ? 13 : 0
      const b = [x - w, y + dy - 8, x + w, y + dy + 8]
      if (x < 0 || y < 0 || x > f.width || y > f.height || taken.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1])) continue
      taken.push(b)
      show.push({ i, x: p[0], y: p[1] + dy / t.k })
    }
    names.selectAll('text').data(show, s => s.i.id).join('text').attr('x', s => s.x).attr('y', s => s.y).attr('font-size', 12 / t.k).text(s => s.i.name)
  }

  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  const glide = () => calm.matches ? svg : svg.transition().duration(700).ease(d3.easeCubicInOut)
  return {
    // `subjectKind` is 'countries' or a key of DATA.places.
    set(subjectKind, list, where) {
      kind = subjectKind; items = list; ids = new Set(list.map(i => i.id)); region = where; marks = {}
      draw()
    },
    draw,
    mark(next) { marks = next; paint() },
    names(on) { naming = on; label() },
    reset() { glide().call(zoom.transform, d3.zoomIdentity) },
    zoomBy(k) { glide().call(zoom.scaleBy, k) },
    show(id, most = region === 'World' ? 9 : 4) {
      const f = frame(), [[x0, y0], [x1, y1]] = path.bounds(mainland(id))
      if (!isFinite(x0)) return
      const w = Math.max(40, f.x1 - f.x0), h = Math.max(40, f.y1 - f.y0)
      const k = Math.max(1, Math.min(most, .45 * Math.min(w / (x1 - x0 || 1), h / (y1 - y0 || 1))))
      glide().call(zoom.transform, d3.zoomIdentity.translate((f.x0 + f.x1) / 2, (f.y0 + f.y1) / 2).scale(k).translate(-(x0 + x1) / 2, -(y0 + y1) / 2))
    },
    outline(id) {
      const g = mainland(id), [x, y] = d3.geoCentroid(g)
      return d3.geoPath(d3.geoAzimuthalEqualArea().rotate([-x, -y]).fitExtent([[4, 4], [316, 186]], g))(g)
    },
    middle,
    // Kilometres across so many pixels in the middle of the view.
    across(px) {
      const { width, height } = svgNode.getBoundingClientRect(), t = d3.zoomTransform(svgNode), at = x => projection.invert(t.invert([x, height / 2]))
      return projection ? d3.geoDistance(at((width - px) / 2), at((width + px) / 2)) * 6371 : 0
    },
    shape: id => shape.get(id),
    layer: k => layers[k] ?? places[k].map(i => ({ type: 'Feature', id: i.id, geometry: shape.get(i.id) })),
  }
}
