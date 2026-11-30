import { describe, expect, it } from 'vitest'
import {
  extractDiagramAccessibility,
  requireDiagramDescription,
} from '@/lib/diagrams/accessibility'

describe('diagram accessibility contract', () => {
  it('reads title and description comments', () => {
    const parsed = extractDiagramAccessibility(
      '%% title: Product architecture\n%% description: A governed flow.\narchitecture-beta\n',
    )
    expect(parsed).toEqual({ title: 'Product architecture', description: 'A governed flow.' })
  })

  it('accepts native compatibility keywords', () => {
    const parsed = extractDiagramAccessibility(
      'accTitle: Title\naccDescr: Description\nflowchart LR\n',
    )
    expect(parsed).toEqual({ title: 'Title', description: 'Description' })
  })

  it('collapses whitespace and ignores empty descriptions', () => {
    expect(
      extractDiagramAccessibility('%% description:    one   line   only  \n').description,
    ).toBe('one line only')
    expect(extractDiagramAccessibility('%% description:   \n').description).toBeUndefined()
  })

  it('requires a description before rendering', () => {
    expect(() => requireDiagramDescription('flowchart LR\n A-->B')).toThrow(/description/)
    expect(requireDiagramDescription('%% description: ok\nflowchart LR')).toBe('ok')
  })
})
