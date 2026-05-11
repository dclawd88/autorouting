import { expect, test } from "bun:test"
import { MultilayerIjump } from "algos/multi-layer-ijump/MultilayerIjump"
import { ObstacleList3d } from "algos/multi-layer-ijump/ObstacleList3d"
import type { Obstacle } from "autorouting-dataset/lib/types"

test("repro3 does not create a no-wall jump away from the goal", () => {
  const obstacle: Obstacle = {
    type: "rect",
    layers: ["top"],
    center: { x: 0, y: 0 },
    width: 2,
    height: 2,
    connectedTo: [],
  }

  const autorouter = new MultilayerIjump({
    input: {
      layerCount: 2,
      minTraceWidth: 0.15,
      obstacles: [obstacle],
      connections: [],
      bounds: { minX: -6, maxX: 6, minY: -6, maxY: 6 },
    },
  })

  autorouter.obstacles = new ObstacleList3d(2, [obstacle])
  autorouter.startNode = {
    x: -3,
    y: 0,
    l: 0,
    g: 0,
    h: 0,
    f: 0,
    nodesInPath: 0,
    manDistFromParent: 0,
    parent: null,
  } as any
  autorouter.goalPoint = { x: 3, y: -5, l: 0 } as any

  const neighbors = autorouter.getNeighbors({
    x: -1.15,
    y: 0,
    l: 0,
    g: 0,
    h: 0,
    f: 0,
    nodesInPath: 1,
    manDistFromParent: 1.85,
    parent: autorouter.startNode,
    obstacleHit: obstacle,
  } as any)

  expect(neighbors.some((n) => Math.abs(n.y - 5) < 1e-9)).toBe(false)
  expect(neighbors.some((n) => Math.abs(n.y + 5) < 1e-9)).toBe(true)
})
