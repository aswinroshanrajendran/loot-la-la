# Loot La La, source code

An original co-op heist game for the browser. Three.js draws it, PeerJS connects the players.

## Build

```
python3 src/build.py
```

This writes `index.html` in the main folder. Open it with a local web server:

```
python3 -m http.server 8000
```

Then go to http://localhost:8000. To get one single file to double-click: `python3 src/build.py --one LootLaLa.html`.

## Where is what

| File | What it holds |
| --- | --- |
| `page.html` | The page, menus and styles |
| `order.txt` | The order of the modules. They share one scope, so the order matters |
| `game.js` | Main loop, network, night rules, ghosts, saves |
| `world.js`, `museum.js`, `karai.js` | The maps |
| `swap.js` | Rooms that swap places every night |
| `figures.js`, `human.js`, `walk.js` | Players and how they move |
| `vault.js`, `mech.js` | Vaults, extraction, traps, breaking things |
| `slip19.js`, `poss.js` | The watchman, the possessed friend |
| `karai2.js`, `kghost.js` | Karaikudi, Mohini Pisasu, Suruttu Thatha |
| `veneur.js` | The blind hunter and his gun |
| `booklet.js` | The ghost book |
| `life22.js` | Life packs, giving life, gas when jumping |
| `hunt.js` | The Hunt (one player is the ghost) |
| `pad.js` | Controllers |
| `snd/`, `img/` | Sounds and small pictures |

## Branches

- `main` is the live website.
- `next` is for testing. Never push to `main` before a test on `next`.
