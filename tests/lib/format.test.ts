import { describe, expect, it } from 'vitest'
import { formatDate } from '@/lib/format'

describe('formatDate', () => {
  it('formats the same instant for each locale', () => {
    expect(formatDate('2026-11-26', 'en')).toMatch(/2026/)
    expect(formatDate('2026-11-26', 'pt')).toMatch(/2026/)
    expect(formatDate('2026-11-26', 'es')).toMatch(/2026/)
  })

  it('does not drift across timezones', () => {
    expect(formatDate('2026-01-01', 'en')).toContain('2026')
    expect(formatDate('2026-01-01', 'en')).not.toContain('2025')
  })
})
