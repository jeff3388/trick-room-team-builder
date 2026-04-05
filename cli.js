#!/usr/bin/env node
/**
 * Trick Room Team Builder CLI
 * Usage: node cli.js [--setters | --abusers | --max-speed <n>]
 */

const setters = [
  { name: 'Cresselia',   baseSpeed: 85, lv50ZeroSpeed: 112, tier: 'S', notes: 'Bulky, dual screen support' },
  { name: 'Farigiraf',   baseSpeed: 60, lv50ZeroSpeed: 94,  tier: 'S', notes: 'Long Neck — prevents flinch/priority' },
  { name: 'Porygon2',    baseSpeed: 60, lv50ZeroSpeed: 94,  tier: 'S', notes: 'Eviolite bulk, Download boost' },
  { name: 'Ursaluna',    baseSpeed: 50, lv50ZeroSpeed: 86,  tier: 'A', notes: 'Setter + abuser in one' },
  { name: 'Bronzong',    baseSpeed: 33, lv50ZeroSpeed: 72,  tier: 'A', notes: 'Gravity + TR, Levitate' },
  { name: 'Hatterene',   baseSpeed: 29, lv50ZeroSpeed: 68,  tier: 'A', notes: 'Magic Bounce, strong attacker' },
  { name: 'Mimikyu',     baseSpeed: 96, lv50ZeroSpeed: 119, tier: 'B', notes: 'Disguise protection, fast setter' },
  { name: 'Aromatisse',  baseSpeed: 29, lv50ZeroSpeed: 68,  tier: 'B', notes: 'Fairy type utility' },
  { name: 'Indeedee-F',  baseSpeed: 80, lv50ZeroSpeed: 108, tier: 'B', notes: 'Psychic Surge, Follow Me' },
]

const abusers = [
  { name: 'Ursaluna',    baseSpeed: 50, lv50ZeroSpeed: 86,  tier: 'S', bestItem: 'Flame Orb' },
  { name: 'Dondozo',     baseSpeed: 35, lv50ZeroSpeed: 73,  tier: 'S', bestItem: 'Leftovers' },
  { name: 'Amoonguss',   baseSpeed: 30, lv50ZeroSpeed: 69,  tier: 'S', bestItem: 'Rocky Helmet' },
  { name: 'Torkoal',     baseSpeed: 20, lv50ZeroSpeed: 58,  tier: 'A', bestItem: 'Charcoal / White Herb' },
  { name: 'Iron Hands',  baseSpeed: 45, lv50ZeroSpeed: 82,  tier: 'A', bestItem: 'Assault Vest' },
  { name: 'Mudsdale',    baseSpeed: 35, lv50ZeroSpeed: 73,  tier: 'A', bestItem: 'Assault Vest' },
  { name: 'Stakataka',   baseSpeed: 13, lv50ZeroSpeed: 54,  tier: 'B', bestItem: 'Lum Berry' },
  { name: 'Oranguru',    baseSpeed: 60, lv50ZeroSpeed: 94,  tier: 'B', bestItem: 'Sitrus Berry' },
]

const args = process.argv.slice(2)

if (args.includes('--setters')) {
  console.log('\nTrick Room Setters (sorted by 0-IV Lv.50 speed, slowest first):')
  console.log('='.repeat(70))
  const sorted = [...setters].sort((a, b) => a.lv50ZeroSpeed - b.lv50ZeroSpeed)
  sorted.forEach(p => {
    console.log(`[${p.tier}] ${p.name.padEnd(14)} Base: ${String(p.baseSpeed).padStart(3)} | Lv50 0IV: ${String(p.lv50ZeroSpeed).padStart(3)} | ${p.notes}`)
  })
} else if (args.includes('--abusers')) {
  console.log('\nTrick Room Abusers (sorted by 0-IV Lv.50 speed, slowest first):')
  console.log('='.repeat(70))
  const sorted = [...abusers].sort((a, b) => a.lv50ZeroSpeed - b.lv50ZeroSpeed)
  sorted.forEach(p => {
    console.log(`[${p.tier}] ${p.name.padEnd(14)} Base: ${String(p.baseSpeed).padStart(3)} | Lv50 0IV: ${String(p.lv50ZeroSpeed).padStart(3)} | Item: ${p.bestItem}`)
  })
} else if (args.includes('--max-speed')) {
  const maxIdx = args.indexOf('--max-speed')
  const threshold = parseInt(args[maxIdx + 1] || '80', 10)
  console.log(`\nPokémon with Lv50 0-IV speed ≤ ${threshold} (move first under Trick Room):`)
  console.log('='.repeat(60))
  const all = [...setters, ...abusers].filter((p, i, arr) => arr.findIndex(x => x.name === p.name) === i)
  all.filter(p => p.lv50ZeroSpeed <= threshold)
    .sort((a, b) => a.lv50ZeroSpeed - b.lv50ZeroSpeed)
    .forEach(p => console.log(`  ${p.name.padEnd(14)} Lv50 0IV Speed: ${p.lv50ZeroSpeed}`))
} else {
  console.log('Usage: node cli.js [--setters | --abusers | --max-speed <n>]')
  console.log('\nExamples:')
  console.log('  node cli.js --setters')
  console.log('  node cli.js --abusers')
  console.log('  node cli.js --max-speed 75')
}
