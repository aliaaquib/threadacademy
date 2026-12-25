// Subjects, game types and rules, with no page code, so `npm test` can run them.
globalThis.GAME = {
  // Subjects, game types and regions in menu order. Subjects with `of` ask about a fact of a country.
  subjects: {
    countries: { title: 'Countries', one: 'country', types: ['find', 'eliminate', 'six', 'spelling', 'training', 'group', 'outline'], regions: ['Europe', 'Asia', 'Africa', 'Americas', 'Oceania', 'World', 'Caribbean', 'European Union', 'OECD', 'NATO', 'Former USSR', 'custom'] },
    capitals: { title: 'Capitals', one: 'capital', of: 'capital', types: ['find', 'eliminate', 'six', 'training'], regions: ['Europe', 'Asia', 'Africa', 'Americas', 'Oceania', 'World', 'Caribbean', 'custom'] },
    flags: { title: 'Flags', one: 'flag', of: 'flag', types: ['find', 'eliminate', 'six', 'training'], regions: ['Europe', 'Asia', 'Africa', 'Americas', 'Oceania', 'World', 'Caribbean', 'Similar', 'custom'] },
    emblems: { title: 'Emblems', one: 'emblem', of: 'emblem', types: ['find', 'eliminate', 'six', 'training'], regions: ['Europe', 'Asia', 'Africa', 'Americas', 'Oceania', 'World', 'Caribbean', 'custom'] },
    currencies: { title: 'Currencies', one: 'currency', of: 'currency', types: ['find', 'eliminate', 'six', 'training'], regions: ['Europe', 'Asia', 'Africa', 'Americas', 'Oceania', 'World'] },
    cities: { title: 'Cities', one: 'city', types: ['find', 'eliminate', 'six', 'training'], regions: ['Europe', 'Asia', 'Africa', 'Americas', 'Oceania', 'World', 'custom'] },
    seas: { title: 'Oceans/Seas', one: 'sea', types: ['find', 'eliminate', 'six', 'training'], regions: ['Atlantic Ocean', 'Pacific Ocean', 'Indian Ocean', 'Arctic Ocean', 'Southern Ocean', 'World', 'custom'] },
    rivers: { title: 'Rivers', one: 'river', types: ['find', 'eliminate', 'six', 'training'], regions: ['Europe', 'Asia', 'Africa', 'Americas', 'World', 'custom'] },
    mountains: { title: 'Mountains', one: 'mountain', types: ['find', 'eliminate', 'six', 'training'], regions: ['Europe', 'Asia', 'Africa', 'Americas', 'World', 'custom'] },
    deserts: { title: 'Deserts', one: 'desert', types: ['find', 'eliminate', 'six', 'training'], regions: ['Europe', 'Asia', 'Africa', 'Americas', 'Oceania', 'World', 'custom'] },
    trenches: { title: 'Oceanic trenches', one: 'trench', types: ['find', 'eliminate', 'six', 'training'], regions: ['Atlantic Ocean', 'Pacific Ocean', 'Indian Ocean', 'Arctic Ocean', 'Southern Ocean', 'World', 'custom'] },
    currents: { title: 'Ocean currents', one: 'current', types: ['find', 'eliminate', 'six', 'training'], regions: ['Atlantic Ocean', 'Pacific Ocean', 'Indian Ocean', 'Arctic Ocean', 'Southern Ocean', 'World', 'custom'] },
    lakes: { title: 'Lakes', one: 'lake', types: ['find', 'eliminate', 'six', 'training'], regions: ['Europe', 'Asia', 'Africa', 'Americas', 'Oceania', 'World', 'custom'] },
    islands: { title: 'Islands', one: 'island', types: ['find', 'eliminate', 'six', 'training'], regions: ['Europe', 'Asia', 'Africa', 'Americas', 'Oceania', 'World', 'custom'] },
    winds: { title: 'Winds', one: 'wind', types: ['find', 'eliminate', 'six', 'training'], regions: ['Europe', 'Asia', 'Africa', 'Americas', 'Oceania', 'World', 'custom'] },
  },
  types: { find: 'Find', eliminate: 'Eliminate', six: '6 answers', spelling: 'Spelling', training: 'Training', group: 'Group', outline: 'Outlines' },
  groups: ['European Union', 'OECD', 'NATO', 'BRICS', 'OPEC'],
  similar: ['Red and blue flags', 'British-style flags', 'Red and white flags', 'Red and black flags', 'Yellow and green flags'],
  timed: ['find', 'six', 'outline'], // these give LIMIT milliseconds a question
  LIMIT: 20000,
  PENALTY: 5000, // added for a wrong answer in Eliminate and Group

  // The levels of one region: how many questions, out of which places. `geo` gives a place's latitude and size.
  levels(subject, type, region, pool, geo) {
    const out = [], add = (id, name, list, n = list.length) => out.push({ id, name, pool: list, n })
    const world = region === 'World', nations = subject === 'countries' || !!this.subjects[subject].of
    if (['find', 'six', 'spelling'].includes(type)) {
      const sizes = nations ? (world ? [['easy30', 'easy', 30], ['50', 'normal', 50], ['70', 'hard', 70]] : [['easy', 'easy', 10], ['25', 'normal', 25]])
        : subject === 'cities' ? [world ? ['50', 'normal', 50] : ['25', 'normal', 25]] : []
      for (const [id, name, n] of sizes) if (pool.length > n && !(type === 'six' && name === 'easy')) add(id, name, pool, n)
      const tags = { cities: [['Biggest', 'biggest'], ['Capital cities', 'capitals']], rivers: [['Longest', 'longest']], mountains: [['Ranges', 'ranges'], ['Peaks', 'peaks'], ['Volcanoes', 'volcanoes']] }[subject] ?? []
      for (const [tag, name] of tags) {
        const list = pool.filter(i => i.in.includes(tag))
        if (list.length >= 4 && list.length < pool.length && (world || !['biggest', 'volcanoes'].includes(name))) add(name, name, list)
      }
      if (subject === 'deserts' && world) add('biggest', 'biggest', [...pool].sort((a, b) => geo.size(b) - geo.size(a)).slice(0, 15))
      const split = region === 'Americas' && (nations || ['rivers', 'mountains'].includes(subject)) ? 8 : region === 'Africa' && subject === 'countries' ? 4 : null
      if (split !== null) for (const [name, up] of [['north', true], ['south', false]]) add(name, name, pool.filter(i => geo.lat(i) > split === up))
    }
    add('all', 'all', pool)
    return out
  },
  // Flags that look the same count as one answer.
  twins: { rou: 'tcd', mco: 'idn' },

  // Two items with the same value are both right, such as every country that uses the euro.
  value(subject, item) {
    const of = this.subjects[subject].of
    if (of === 'flag') return this.twins[item.code] ?? item.code
    return of === 'emblem' ? item.code : item[of ?? 'name']
  },
  shuffle(list) {
    const a = [...list]
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]]
    }
    return a
  },
  items(data, subject) {
    if (subject === 'emblems') return data.countries.filter(c => c.emblem)
    return this.subjects[subject].of || subject === 'countries' ? data.countries : data.places[subject]
  },
  pool(data, subject, type, inRegion) {
    return this.items(data, subject).filter(i => inRegion(i) && (type !== 'outline' || subject !== 'countries' || i.area >= 1000)) // smaller outlines are just blobs
  },
  // A level's questions. The fewer it asks, the better known its places are.
  queue({ pool, n }) {
    const known = i => i.pop ? -i.pop : i.fame
    const from = n < pool.length ? [...pool].sort((a, b) => known(a) - known(b)).slice(0, Math.ceil(n * 1.5)) : pool
    return this.shuffle(from).slice(0, n)
  },
  // The answer and five others with different values, from the same region where there are enough.
  options(subject, answer, all) {
    const seen = new Set([this.value(subject, answer)]), out = [answer]
    const near = i => i.in[1] === answer.in[1]
    for (const i of [...this.shuffle(all.filter(near)), ...this.shuffle(all.filter(i => !near(i)))]) {
      if (out.length === 6) break
      const v = this.value(subject, i)
      if (!seen.has(v)) { seen.add(v); out.push(i) }
    }
    return this.shuffle(out)
  },
  beats(a, b) { return !b || a.right > b.right || (a.right === b.right && a.ms < b.ms) },
  clock(ms) { const t = Math.floor(ms / 100); return `${Math.floor(t / 600)}:${String(Math.floor(t / 10) % 60).padStart(2, '0')}.${t % 10}` },
  // An answer history is a string of 1s and 0s, newest last. Mastery is the share right in the last five.
  mastery(history = '') { return [...history.slice(-5)].filter(x => x === '1').length / 5 },
  // The word's characters. In Hindi a consonant and its vowel sign are one, as they are written.
  chars(word) { return word.match(/(?:\p{L}\u093c?\u094d)*\p{L}\p{M}*|[^]/gu) },
  // The tile a character is spelled with, or '' when it is filled in for the player: A to Z without accents, Cyrillic as it is but Е for Ё.
  letter(ch) {
    if (/\p{Script=Cyrillic}/u.test(ch)) return ch.toUpperCase().replace('Ё', 'Е')
    return /\p{Script=Devanagari}/u.test(ch) ? ch : ch.normalize('NFD')[0].toUpperCase().match(/[A-Z]/)?.[0] ?? ''
  },
  // The word's own letters and four that don't belong.
  tiles(word) {
    const own = this.chars(word).map(this.letter).filter(Boolean)
    const others = [/\p{Script=Cyrillic}/u, /\p{Script=Devanagari}/u].findIndex(r => r.test(own[0]))
    return this.shuffle([...own, ...this.shuffle([...['АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЫЯ', 'कगचजटडतदनपबमयरलवशसह'][others] ?? 'ABCDEFGHIJKLMNOPRSTUVWY'].filter(l => !own.includes(l))).slice(0, 4)])
  },
}
