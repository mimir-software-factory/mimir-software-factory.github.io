/**
 * Accessibility extraction for Mermaid diagrams.
 *
 * `accTitle`/`accDescr` are not accepted by every Mermaid parser, so the
 * authoring contract is a single-line `%% title:` and `%% description:`
 * comment. The renderer turns them into native SVG `<title>` and `<desc>`
 * elements, which screen readers understand.
 */
export interface DiagramAccessibility {
  title?: string
  description?: string
}

const DESCRIPTION_RE = /^[ \t]*%%[ \t]*description[ \t]*:[ \t]*(.+?)[ \t]*$/im
const TITLE_RE = /^[ \t]*%%[ \t]*title[ \t]*:[ \t]*(.+?)[ \t]*$/im
const ACC_DESCR_RE = /^[ \t]*accDescr[ \t]*:[ \t]*(.+?)[ \t]*$/im
const ACC_TITLE_RE = /^[ \t]*accTitle[ \t]*:[ \t]*(.+?)[ \t]*$/im

function clean(value: string | undefined): string | undefined {
  if (!value) return undefined
  const text = value.replace(/\s+/g, ' ').trim()
  return text.length > 0 ? text : undefined
}

export function extractDiagramAccessibility(code: string): DiagramAccessibility {
  const description =
    clean(DESCRIPTION_RE.exec(code)?.[1]) ?? clean(ACC_DESCR_RE.exec(code)?.[1])
  const title = clean(TITLE_RE.exec(code)?.[1]) ?? clean(ACC_TITLE_RE.exec(code)?.[1])
  return { title, description }
}

export function requireDiagramDescription(code: string): string {
  const { description } = extractDiagramAccessibility(code)
  if (!description) {
    throw new Error(
      'Diagram is missing the required "%% description: ..." comment for screen readers.',
    )
  }
  return description
}
