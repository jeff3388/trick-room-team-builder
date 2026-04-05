# Trick Room VGC Team Builder — Best Trick Room Pokemon & Setters Guide

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Last Commit](https://img.shields.io/github/last-commit/twjojo/trick-room-team-builder)
![Stars](https://img.shields.io/github/stars/twjojo/trick-room-team-builder)

A curated data resource for building competitive **trick room VGC teams** in Pokémon Doubles. Includes tier-ranked setters, abusers, speed benchmarks under Trick Room, and ready-to-use team templates for Regulation G.

---

## Why Trick Room?

Trick Room reverses the turn order for 5 turns, letting the slowest Pokémon move first. In VGC (Video Game Championships), this creates an entirely different meta where 0-Speed IVs and minimal EV investment become strengths. This dataset helps you identify the best trick room pokemon for each role.

---

## Trick Room Setters — Tier List

| Tier | Pokemon | Base Speed | 0 IV / 0 EV Lv.50 | Notes |
|------|---------|-----------|---------------------|-------|
| S | Cresselia | 85 | 112 | Bulky, dual screen support |
| S | Farigiraf | 60 | 94 | Long Neck — prevents flinch/priority |
| S | Porygon2 | 60 | 94 | Eviolite bulk, Download boost |
| A | Ursaluna | 50 | 86 | Setter + abuser in one |
| A | Bronzong | 33 | 72 | Gravity + TR, Levitate |
| A | Hatterene | 29 | 68 | Magic Bounce, strong attacker |
| B | Mimikyu | 96 | 119 | Disguise protection, fast setter |
| B | Aromatisse | 29 | 68 | Fairy type utility |
| B | Indeedee-F | 80 | 108 | Psychic Surge, Follow Me |

---

## Trick Room Abusers — Tier List

| Tier | Pokemon | Base Speed | 0 IV / 0 EV Lv.50 | Best Item |
|------|---------|-----------|---------------------|-----------|
| S | Ursaluna | 50 | 86 | Flame Orb |
| S | Dondozo | 35 | 73 | Leftovers |
| S | Amoonguss | 30 | 69 | Rocky Helmet |
| A | Torkoal | 20 | 58 | Charcoal / White Herb |
| A | Iron Hands | 45 | 82 | Assault Vest |
| A | Mudsdale | 35 | 73 | Assault Vest |
| B | Stakataka | 13 | 54 | Lum Berry |
| B | Oranguru | 60 | 94 | Sitrus Berry |

---

## Speed Under Trick Room — Key Benchmarks

Under Trick Room, slower Pokémon move first. Target these speed tiers:

```
Under TR, move order (slowest first):
< 58  → faster than Torkoal (moves before it under TR)
< 69  → faster than Amoonguss under TR
< 73  → faster than Dondozo under TR
< 82  → faster than Iron Hands (0 IV, 0 EV) under TR
< 86  → faster than Ursaluna under TR
```

---

## EV Spreads for Key Setters

### Cresselia (Trick Room Setter)
```
Nature: Sassy / Relaxed
IVs: 0 Speed
EVs: 252 HP / 180 Def / 76 SpDef  (Sassy)
Moves: Trick Room, Moonblast, Ice Beam, Helping Hand
Item: Sitrus Berry / Colbur Berry
```

### Porygon2 (Trick Room Setter)
```
Nature: Relaxed
IVs: 0 Speed
EVs: 252 HP / 92 Def / 164 SpDef
Moves: Trick Room, Recover, Ice Beam, Thunderbolt
Item: Eviolite
```

### Farigiraf (Trick Room Setter)
```
Nature: Sassy
IVs: 0 Speed
EVs: 252 HP / 100 Def / 156 SpDef
Moves: Trick Room, Helping Hand, Hyper Voice, Shadow Ball
Item: Sitrus Berry
```

---

## Team Templates

### Template 1 — Ursaluna Core
```
Ursaluna @ Flame Orb (Abuser)
Cresselia @ Sitrus Berry (Setter)
Dondozo @ Leftovers (Abuser)
Farigiraf @ Sitrus Berry (Setter)
Incineroar @ Assault Vest (Utility)
Amoonguss @ Rocky Helmet (Redirect)
```

### Template 2 — Torkoal Sun + TR
```
Torkoal @ White Herb (Setter + Abuser)
Porygon2 @ Eviolite (TR Setter)
Groudon @ Life Orb (Sun Abuser)
Iron Hands @ Assault Vest (Abuser)
Incineroar @ Assault Vest (Utility)
Amoonguss @ Rocky Helmet (Redirect)
```

---

## How to Use This Data

```bash
git clone https://github.com/twjojo/trick-room-team-builder
cd trick-room-team-builder

# View all TR setters sorted by base speed
node cli.js --setters

# View abusers sorted by 0-IV speed stat
node cli.js --abusers

# Filter by speed tier threshold
node cli.js --max-speed 70
```

---

## Related Tools

- [Trick Room team strategy guide on pokestats.cc](https://pokestats.cc/guides/trick-room-team-guide) — Full in-depth guide including damage calcs and counter strategies
- [VGC speed tier reference](https://pokestats.cc/guides/vgc-speed-tiers) — Compare speed tiers under Trick Room vs normal conditions

---

## Data Sources

- Speed stats calculated using official Lv.50 formula: `floor((floor((2*base + iv + floor(ev/4)) * 50/100) + 5) * natureMult)`
- Regulation G legality verified against official Pokémon VGC rules (2025 season)

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to add new Pokémon, update spreads, or report errors.

---

## License

MIT License. Data is free to use, share, and modify with attribution.
