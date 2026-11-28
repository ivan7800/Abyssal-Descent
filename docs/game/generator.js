export function seededRandom(seedText) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < seedText.length; i++) {
        h ^= seedText.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    let a = h || 0x9e3779b9;
    return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
function shuffle(items, rnd) {
    const a = [...items];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}
const key = (p) => `${p.x},${p.y}`;
// Authored campaign: observatory prison, buried city, memory galleries, ritual abyss.
// Coordinates are deliberate; the seed varies only optional event slots and extra loot order.
// Keep the original 17x13 footprint, east-facing entry and the v5 save schema.
const CAMPAIGN = {
  1: {
    map: [
      "#################",
      "#........########",
      "###.###.#########",
      "##...#...##.....#",
      "##...#...##.....#",
      "##..............#",
      "####.###.##.....#",
      "####.###.##.....#",
      "##....#...###.###",
      "##....#...#.....#",
      "##....#...#.....#",
      "##....#####.....#",
      "#################"
    ],
    start: {"x":1,"y":1},
    exit: {"x":13,"y":11},
    sanctuary: {"x":2,"y":3},
    npc: null,
    altars: [],
    miniboss: {"x":10,"y":5},
    setpieces: [{"x":4,"y":4},{"x":3,"y":10}],
    enemySpawns: [{"x":7,"y":3},{"x":5,"y":5},{"x":12,"y":4},{"x":14,"y":6},{"x":8,"y":9},{"x":4,"y":8}],
    lootSpawns: [{"x":3,"y":3},{"x":7,"y":4},{"x":2,"y":9},{"x":5,"y":11},{"x":9,"y":10},{"x":12,"y":6},{"x":15,"y":10}],
    eventSpawns: [{"x":4,"y":1},{"x":8,"y":1},{"x":6,"y":4},{"x":3,"y":8},{"x":5,"y":9},{"x":7,"y":9},{"x":11,"y":4},{"x":14,"y":10}],
    eventCount: 6,
  },
  2: {
    map: [
      "#################",
      "#..........#....#",
      "###.##.....#....#",
      "##...###.###....#",
      "##...#..........#",
      "##.........######",
      "##...#.....######",
      "###.##.....######",
      "#....#..........#",
      "#....###.###....#",
      "#....#.....#....#",
      "#....#.....#....#",
      "#################"
    ],
    start: {"x":1,"y":1},
    exit: {"x":14,"y":10},
    sanctuary: {"x":2,"y":4},
    npc: {"x":4,"y":5},
    altars: [{"x":2,"y":10},{"x":14,"y":2}],
    miniboss: null,
    setpieces: [{"x":7,"y":2},{"x":9,"y":11}],
    enemySpawns: [{"x":3,"y":6},{"x":2,"y":8},{"x":7,"y":4},{"x":9,"y":2},{"x":12,"y":3},{"x":7,"y":10},{"x":13,"y":8},{"x":15,"y":10}],
    lootSpawns: [{"x":6,"y":4},{"x":4,"y":9},{"x":9,"y":1},{"x":10,"y":7},{"x":1,"y":11},{"x":13,"y":1},{"x":6,"y":11},{"x":12,"y":11}],
    eventSpawns: [{"x":4,"y":1},{"x":2,"y":5},{"x":1,"y":9},{"x":3,"y":11},{"x":6,"y":6},{"x":10,"y":5},{"x":8,"y":2},{"x":12,"y":2},{"x":15,"y":4},{"x":8,"y":10},{"x":10,"y":11},{"x":13,"y":9}],
    eventCount: 8,
  },
  3: {
    map: [
      "#################",
      "#.....###########",
      "#####.####.....##",
      "####...........##",
      "####....##.....##",
      "####.######.#####",
      "####.###....#####",
      "##....##...######",
      "##..............#",
      "##....##...#....#",
      "##....######....#",
      "############....#",
      "#################"
    ],
    start: {"x":1,"y":1},
    exit: {"x":14,"y":11},
    sanctuary: {"x":5,"y":3},
    npc: null,
    altars: [{"x":3,"y":9},{"x":11,"y":3}],
    miniboss: {"x":14,"y":2},
    setpieces: [{"x":2,"y":10},{"x":13,"y":4}],
    enemySpawns: [{"x":6,"y":4},{"x":4,"y":6},{"x":2,"y":8},{"x":5,"y":10},{"x":8,"y":8},{"x":10,"y":3},{"x":12,"y":4},{"x":12,"y":9},{"x":15,"y":10}],
    lootSpawns: [{"x":4,"y":3},{"x":5,"y":7},{"x":2,"y":7},{"x":7,"y":8},{"x":9,"y":6},{"x":13,"y":2},{"x":10,"y":9},{"x":15,"y":11}],
    eventSpawns: [{"x":3,"y":1},{"x":7,"y":3},{"x":4,"y":7},{"x":3,"y":8},{"x":4,"y":10},{"x":5,"y":9},{"x":8,"y":7},{"x":9,"y":9},{"x":10,"y":2},{"x":12,"y":2},{"x":14,"y":4},{"x":11,"y":6},{"x":13,"y":8},{"x":15,"y":9}],
    eventCount: 10,
  },
  4: {
    map: [
      "#################",
      "#....############",
      "#.........##....#",
      "#....##.........#",
      "####.##...##....#",
      "####.###.###....#",
      "##....#...###.###",
      "##....#...###.###",
      "##..............#",
      "##....##.###....#",
      "#####.......#####",
      "#####.......#####",
      "#################"
    ],
    start: {"x":1,"y":1},
    exit: {"x":8,"y":11},
    sanctuary: {"x":2,"y":3},
    npc: null,
    altars: [{"x":3,"y":8},{"x":8,"y":3},{"x":14,"y":4}],
    miniboss: null,
    setpieces: [{"x":2,"y":9},{"x":15,"y":2}],
    enemySpawns: [{"x":4,"y":3},{"x":7,"y":2},{"x":2,"y":7},{"x":5,"y":8},{"x":9,"y":4},{"x":12,"y":3},{"x":15,"y":5},{"x":13,"y":8},{"x":7,"y":7},{"x":10,"y":10}],
    lootSpawns: [{"x":3,"y":2},{"x":4,"y":6},{"x":7,"y":4},{"x":12,"y":2},{"x":15,"y":3},{"x":5,"y":9},{"x":9,"y":7},{"x":14,"y":9},{"x":6,"y":11}],
    eventSpawns: [{"x":2,"y":1},{"x":4,"y":2},{"x":3,"y":6},{"x":5,"y":7},{"x":4,"y":9},{"x":8,"y":2},{"x":9,"y":3},{"x":7,"y":6},{"x":8,"y":7},{"x":12,"y":4},{"x":13,"y":5},{"x":15,"y":8},{"x":12,"y":9},{"x":5,"y":10},{"x":11,"y":11},{"x":7,"y":11}],
    eventCount: 12,
  },
}

function authoredDungeon(seed, width, height, floor) {
  const plan = CAMPAIGN[floor]
  if (!plan || width < 17 || height < 13) return null
  const rnd = seededRandom(seed + ':authored-v1')
  const copy = (p) => ({ ...p })
  return {
    map: Array.from({ length: height }, (_, y) => (plan.map[y] || '').padEnd(width, '#')),
    start: copy(plan.start),
    exit: copy(plan.exit),
    sanctuary: copy(plan.sanctuary),
    npc: plan.npc ? copy(plan.npc) : null,
    altars: plan.altars.map(copy),
    miniboss: plan.miniboss ? copy(plan.miniboss) : null,
    setpieces: plan.setpieces.map(copy),
    enemySpawns: plan.enemySpawns.map(copy),
    lootSpawns: [...plan.lootSpawns.slice(0, 2), ...shuffle(plan.lootSpawns.slice(2), rnd)].map(copy),
    eventSpawns: shuffle(plan.eventSpawns, rnd).slice(0, plan.eventCount).map(copy),
  }
}

export function generateDungeon(seed, width = 19, height = 15, floor = 1) {
    if (width % 2 === 0 || height % 2 === 0)
        throw new Error('Dungeon dimensions must be odd.');
  const authored = authoredDungeon(seed, width, height, floor)
  if (authored) return authored
    const rnd = seededRandom(seed);
    const grid = Array.from({ length: height }, () => Array.from({ length: width }, () => '#'));
    const start = { x: 1, y: 1 };
    grid[start.y][start.x] = '.';
    const stack = [start];
    const dirs = [{ x: 0, y: -2 }, { x: 2, y: 0 }, { x: 0, y: 2 }, { x: -2, y: 0 }];
    while (stack.length) {
        const current = stack[stack.length - 1];
        const choices = shuffle(dirs, rnd).filter(({ x, y }) => {
            const nx = current.x + x;
            const ny = current.y + y;
            return nx > 0 && ny > 0 && nx < width - 1 && ny < height - 1 && grid[ny][nx] === '#';
        });
        if (!choices.length) {
            stack.pop();
            continue;
        }
        const d = choices[0];
        const nx = current.x + d.x;
        const ny = current.y + d.y;
        grid[current.y + d.y / 2][current.x + d.x / 2] = '.';
        grid[ny][nx] = '.';
        stack.push({ x: nx, y: ny });
    }
    const loopChance = floor === 1 ? .09 : floor === 2 ? .12 : floor === 3 ? .14 : .18;
    for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
            if (grid[y][x] !== '#' || rnd() > loopChance)
                continue;
            const horizontal = grid[y][x - 1] === '.' && grid[y][x + 1] === '.';
            const vertical = grid[y - 1][x] === '.' && grid[y + 1][x] === '.';
            if (horizontal || vertical)
                grid[y][x] = '.';
        }
    }
    const distances = bfsDistances(grid, start);
    const points = [...distances.entries()].map(([k, distance]) => {
        const [x, y] = k.split(',').map(Number);
        return { p: { x, y }, distance };
    }).sort((a, b) => a.distance - b.distance);
    const exit = points[points.length - 1]?.p ?? start;
    const used = new Set([key(start), key(exit)]);
    const takeByBand = (minRatio, maxRatio, count) => {
        const maxDistance = Math.max(...points.map(p => p.distance), 1);
        const candidates = shuffle(points.filter(({ p, distance }) => {
            const ratio = distance / maxDistance;
            return ratio >= minRatio && ratio <= maxRatio && !used.has(key(p));
        }).map(v => v.p), rnd);
        const out = [];
        for (const p of candidates) {
            if (out.length >= count)
                break;
            if (used.has(key(p)))
                continue;
            used.add(key(p));
            out.push(p);
        }
        return out;
    };
    const sanctuary = takeByBand(.06, .22, 1)[0] ?? start;
    const npc = floor === 2 ? (takeByBand(.18, .38, 1)[0] ?? null) : null;
    const altars = floor === 2
        ? takeByBand(.40, .78, 2)
        : floor === 3
            ? takeByBand(.35, .82, 2)
            : floor === 4
                ? takeByBand(.25, .88, 3)
                : [];
    const miniboss = floor === 1
        ? (takeByBand(.50, .80, 1)[0] ?? null)
        : floor === 3
            ? (takeByBand(.55, .86, 1)[0] ?? null)
            : null;
    const setpieces = takeByBand(.18, .90, 2);
    const enemyCount = floor === 1 ? 6 : floor === 2 ? 8 : floor === 3 ? 9 : 10;
    const lootCount = floor === 1 ? 7 : floor === 4 ? 9 : 8;
    const eventCount = floor === 1 ? 6 : floor === 2 ? 8 : floor === 3 ? 10 : 12;
    return {
        map: grid.map(row => row.join('')),
        start,
        exit,
        enemySpawns: takeByBand(.20, .94, enemyCount),
        lootSpawns: takeByBand(.15, .90, lootCount),
        eventSpawns: takeByBand(.16, .92, eventCount),
        sanctuary,
        npc,
        altars,
        miniboss,
        setpieces,
    };
}
export function bfsDistances(grid, start) {
    const result = new Map();
    const queue = [start];
    result.set(key(start), 0);
    const steps = [{ x: 0, y: -1 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }];
    for (let i = 0; i < queue.length; i++) {
        const p = queue[i];
        const d = result.get(key(p));
        for (const s of steps) {
            const n = { x: p.x + s.x, y: p.y + s.y };
            const nk = key(n);
            const cell = typeof grid[n.y] === 'string' ? grid[n.y]?.[n.x] : grid[n.y]?.[n.x];
            if (cell !== '.' || result.has(nk))
                continue;
            result.set(nk, d + 1);
            queue.push(n);
        }
    }
    return result;
}
