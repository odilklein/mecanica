import type { DiagramEdge, DiagramNode } from './types'

const ESPACAMENTO_HORIZONTAL = 1.4
const ESPACAMENTO_VERTICAL = 1.2

function nodeWidth(node: DiagramNode) {
  return Number(node.style?.width ?? node.initialWidth ?? 160)
}

function nodeHeight(node: DiagramNode) {
  return Number(node.style?.height ?? node.initialHeight ?? 60)
}

/** Abre espaço entre os nós sem deixar os itens das molduras desalinhados. */
export function expandDiagramNodes(nodes: DiagramNode[]) {
  const expanded = nodes.map((node) => {
    const width = nodeWidth(node)
    const height = nodeHeight(node)
    const isLayer = node.type === 'layer'

    return {
      ...node,
      position: {
        x: node.position.x * ESPACAMENTO_HORIZONTAL,
        y: node.position.y * ESPACAMENTO_VERTICAL,
      },
      ...(isLayer
        ? {
            style: {
              ...node.style,
              width: width * ESPACAMENTO_HORIZONTAL,
              height: height * ESPACAMENTO_VERTICAL,
            },
            initialWidth: width * ESPACAMENTO_HORIZONTAL,
            initialHeight: height * ESPACAMENTO_VERTICAL,
          }
        : {}),
    }
  })

  const expandedById = new Map(expanded.map((node) => [node.id, node]))
  for (const layer of nodes.filter((node) => node.type === 'layer')) {
    const x2 = layer.position.x + nodeWidth(layer)
    const y2 = layer.position.y + nodeHeight(layer)
    const children = nodes.filter((node) => {
      if (node.type === 'layer') return false
      return (
        node.position.x >= layer.position.x &&
        node.position.y >= layer.position.y &&
        node.position.x + nodeWidth(node) <= x2 &&
        node.position.y + nodeHeight(node) <= y2
      )
    })
    if (children.length === 0) continue

    const movedChildren = children.map((node) => expandedById.get(node.id)!)
    const left = Math.min(...movedChildren.map((node) => node.position.x))
    const top = Math.min(...movedChildren.map((node) => node.position.y))
    const right = Math.max(...movedChildren.map((node) => node.position.x + nodeWidth(node)))
    const bottom = Math.max(...movedChildren.map((node) => node.position.y + nodeHeight(node)))
    const expandedLayer = expandedById.get(layer.id)!
    const dx = expandedLayer.position.x + nodeWidth(expandedLayer) / 2 - (left + right) / 2
    const dy = expandedLayer.position.y + nodeHeight(expandedLayer) / 2 - (top + bottom) / 2

    for (const child of movedChildren) {
      child.position = { x: child.position.x + dx, y: child.position.y + dy }
    }
  }

  return expanded
}

export function expandDiagramEdges(edges: DiagramEdge[]) {
  return edges.map((edge) =>
    typeof edge.data?.y === 'number'
      ? {
          ...edge,
          data: { ...edge.data, y: edge.data.y * ESPACAMENTO_VERTICAL },
        }
      : edge,
  )
}
