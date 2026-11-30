import { expect, test } from 'bun:test'
import { useState } from 'react'
import { renderToString } from 'react-dom/server'
import type { ArcDiagramData } from '../src/components/ArcDiagram'
import { useLiveDiagramMotion } from '../src/hooks/useLiveDiagramMotion'

const diagram: ArcDiagramData = {
  id: 'identity',
  layout: { width: 400, height: 200 },
  nodes: { a: { x: 0, y: 0, size: 'medium' } },
  nodeData: { a: { icon: 'Monitor', name: 'A', color: 'violet' } },
  connectors: [],
  connectorStyles: {},
}

/** Renders three times for the same document; the state update stands in for
 *  the player's own setZoom/setPan. */
function renderPasses(animated: boolean) {
  const passes: ReturnType<typeof useLiveDiagramMotion>[] = []
  function Probe() {
    const [pass, setPass] = useState(0)
    passes.push(useLiveDiagramMotion(diagram, animated))
    if (pass < 2) setPass(pass + 1)
    return null
  }
  renderToString(<Probe />)
  return passes
}

// The player's fit effect depends on `data.nodes` and sets state. A new object
// per render made it refit forever, holding the main thread at 100%.
for (const animated of [false, true]) {
  test(`live diagram data keeps its identity across renders (animated: ${animated})`, () => {
    const passes = renderPasses(animated)
    expect(passes).toHaveLength(3)
    for (const pass of passes) {
      expect(pass.data.nodes).toBe(passes[0].data.nodes)
      expect(pass.data).toBe(passes[0].data)
    }
  })
}
