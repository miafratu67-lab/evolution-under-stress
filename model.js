export function simulate({seed, regrowth, mutation, stress}) {
  let state = seed >>> 0;
  const random = () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
  const width = 36;
  const height = 24;
  const grid = Float64Array.from({length: width * height}, () => 0.4 + random() * 0.6);
  const newAgent = () => ({
    x: Math.floor(random() * width), y: Math.floor(random() * height),
    energy: 0.6 + random() * 0.4, trait: random()
  });
  let agents = Array.from({length: 70}, newAgent);
  const history = [];
  const snapshots = [];
  const cell = (x, y) => y * width + x;
  for (let tick = 0; tick <= 180; tick++) {
    const depleted = tick >= 75 && tick < 121;
    for (let index = 0; index < grid.length; index++) {
      grid[index] = Math.min(1, grid[index] + regrowth * (depleted ? 1 - stress : 1));
    }
    const next = [];
    const offset = Math.floor(random() * Math.max(1, agents.length));
    for (let index = 0; index < agents.length; index++) {
      const a = agents[(index + offset) % agents.length];
      const x = (a.x + Math.floor(random() * 3) - 1 + width) % width;
      const y = (a.y + Math.floor(random() * 3) - 1 + height) % height;
      const explore = random();
      if (explore < a.trait || grid[cell(x, y)] > grid[cell(a.x, a.y)]) {
        a.x = x;
        a.y = y;
      }
      const spot = cell(a.x, a.y);
      const intake = Math.min(grid[spot], 0.33 - 0.12 * a.trait);
      grid[spot] -= intake;
      a.energy += intake - 0.135 - 0.055 * a.trait;
      if (a.energy <= 0) continue;
      if (a.energy > 1.62 && agents.length < 460) {
        a.energy *= 0.5;
        const trait = Math.max(0, Math.min(1, a.trait + (random() - 0.5) * mutation));
        next.push({...a, trait});
      }
      next.push(a);
    }
    agents = next;
    const meanTrait = agents.length ? agents.reduce((sum, a) => sum + a.trait, 0) / agents.length : null;
    history.push({tick, population: agents.length, meanTrait, resource: grid.reduce((a, b) => a + b, 0) / grid.length});
    snapshots.push({grid: Float32Array.from(grid), agents: agents.map(a => [a.x, a.y, a.trait])});
  }
  return {history, snapshots, width, height};
}
