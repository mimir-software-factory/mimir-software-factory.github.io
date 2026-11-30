#!/usr/bin/env node
/**
 * Build the branded Excel workbooks from the Markdown resource sources.
 *
 * The Markdown files remain the trilingual source of truth. This script parses
 * them and writes a designed .xlsx beside each file:
 *   - Cover sheet with the Mímir mark and instructions
 *   - Mímir sheet with commercial information and links
 *   - A template sheet tailored to the resource type
 *
 * Usage: npm run resources
 */
import ExcelJS from 'exceljs'
import fs from 'node:fs'
import path from 'node:path'
import { resourcesCopy } from './resources-copy.mjs'

const ROOT = process.cwd()
const RESOURCES = path.join(ROOT, 'public/resources')
const LOGO = path.join(ROOT, 'public/brand/mimir-mark-240.png')
const LOCALES = ['en', 'pt', 'es']

const NAVY = 'FF061225'
const BLUE = 'FF155EEF'
const SILVER = 'FFF5F8FC'
const LINE = 'FFD7E0EA'
const SLATE = 'FF4F5F73'
const WHITE = 'FFFFFFFF'

const thin = { style: 'thin', color: { argb: LINE } }
const allBorders = { top: thin, left: thin, bottom: thin, right: thin }

function parseMarkdown(markdown) {
  const lines = markdown.split(/\r?\n/)
  const title = lines.find((line) => line.startsWith('# '))?.slice(2).trim() ?? 'Template'
  const sections = []
  let current = null
  let table = null

  for (const raw of lines) {
    const line = raw.trimEnd()
    if (line.startsWith('# ')) continue
    if (line.startsWith('## ')) {
      current = { heading: line.slice(3).trim(), paragraphs: [], items: [], checks: [], tables: [] }
      sections.push(current)
      table = null
      continue
    }
    if (line.trim().startsWith('|')) {
      if (!current) {
        current = { heading: '', paragraphs: [], items: [], checks: [], tables: [] }
        sections.push(current)
      }
      if (!table) {
        table = []
        current.tables.push(table)
      }
      const cells = line
        .split('|')
        .slice(1, -1)
        .map((cell) => cell.trim())
      if (cells.every((cell) => /^:?-{2,}:?$/.test(cell))) continue
      table.push(cells)
      continue
    }
    table = null
    if (!current) continue
    if (/^- \[ \]\s+/.test(line)) current.checks.push(line.replace(/^- \[ \]\s+/, ''))
    else if (/^[-*]\s+/.test(line)) current.items.push(line.replace(/^[-*]\s+/, ''))
    else if (/^\d+\.\s+/.test(line)) current.items.push(line.replace(/^\d+\.\s+/, ''))
    else if (line.trim()) current.paragraphs.push(line.trim())
  }

  return { title, sections }
}

function numberFrom(value) {
  const text = String(value ?? '')
    .replace('%', '')
    .replace(',', '.')
    .trim()
  const number = Number(text)
  return Number.isFinite(number) ? number : 0
}

function percentFrom(value) {
  const number = numberFrom(value)
  return number > 1 ? number / 100 : number
}

function styleTitleBand(sheet, title, width = 8) {
  sheet.mergeCells(1, 1, 1, width)
  const cell = sheet.getCell(1, 1)
  cell.value = title
  cell.font = { bold: true, size: 14, color: { argb: WHITE } }
  cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: NAVY } }
  cell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 }
  sheet.getRow(1).height = 30
}

function styleSubtitle(sheet, row, text, width = 8) {
  sheet.mergeCells(row, 1, row, width)
  const cell = sheet.getCell(row, 1)
  cell.value = text
  cell.font = { bold: true, size: 10, color: { argb: BLUE } }
  cell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 }
  sheet.getRow(row).height = 20
}

function styleBody(sheet, row, text, width = 8, height = 18) {
  sheet.mergeCells(row, 1, row, width)
  const cell = sheet.getCell(row, 1)
  cell.value = text
  cell.font = { size: 10, color: { argb: SLATE } }
  cell.alignment = { wrapText: true, vertical: 'top', indent: 1 }
  sheet.getRow(row).height = height
}

function styleHeaderRow(sheet, row, labels) {
  labels.forEach((label, index) => {
    const cell = sheet.getCell(row, index + 1)
    cell.value = label
    cell.font = { bold: true, size: 10, color: { argb: WHITE } }
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: BLUE } }
    cell.alignment = { vertical: 'middle', wrapText: true }
    cell.border = allBorders
  })
  sheet.getRow(row).height = 24
}

function styleSectionRow(sheet, row, text, width) {
  sheet.mergeCells(row, 1, row, width)
  const cell = sheet.getCell(row, 1)
  cell.value = text
  cell.font = { bold: true, size: 10, color: { argb: NAVY } }
  cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: SILVER } }
  cell.alignment = { vertical: 'middle', indent: 1 }
  cell.border = allBorders
  sheet.getRow(row).height = 22
}

function styleBodyRow(sheet, row, values, width) {
  for (let column = 1; column <= width; column += 1) {
    const cell = sheet.getCell(row, column)
    cell.value = values[column - 1] ?? null
    cell.font = { size: 10, color: { argb: NAVY } }
    cell.alignment = { wrapText: true, vertical: 'top' }
    cell.border = allBorders
  }
  sheet.getRow(row).height = 22
}

function addStatusValidation(sheet, column, fromRow, toRow, statuses) {
  const formula = `"${statuses.join(',')}"`
  for (let row = fromRow; row <= toRow; row += 1) {
    sheet.getCell(row, column).dataValidation = {
      type: 'list',
      allowBlank: true,
      formulae: [formula],
      showErrorMessage: true,
      errorTitle: 'Choose a status',
      error: 'Select one value from the list.',
    }
  }
}

function addStatusFormatting(sheet, column, fromRow, toRow, statuses) {
  const colors = {
    [statuses[0]]: 'FFF1F3F5',
    [statuses[1]]: 'FFFFF4E5',
    [statuses[2]]: 'FFFDE8E8',
    [statuses[3]]: 'FFE7F6EC',
    [statuses[4]]: 'FFEAF2FF',
  }
  statuses.forEach((status, index) => {
    sheet.addConditionalFormatting({
      ref: `${column}${fromRow}:${column}${toRow}`,
      rules: [
        {
          type: 'cellIs',
          operator: 'equal',
          formulae: [`"${status}"`],
          style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: colors[status] } } },
          priority: index + 1,
        },
      ],
    })
  })
}

function configureSheet(sheet, headerRow) {
  sheet.views = [{ state: 'frozen', ySplit: headerRow }]
  sheet.pageSetup = {
    orientation: 'landscape',
    fitToPage: true,
    fitToWidth: 1,
    fitToHeight: 0,
    margins: { left: 0.4, right: 0.4, top: 0.5, bottom: 0.5, header: 0.2, footer: 0.2 },
  }
  sheet.headerFooter = { oddFooter: '&C© Mímir Software Factory' }
  sheet.properties.defaultRowHeight = 18
}

function buildCover(workbook, copy, imageId, templateTitle) {
  const sheet = workbook.addWorksheet(copy.coverSheet, { properties: { tabColor: { argb: NAVY } } })
  sheet.columns = [
    { width: 2 },
    { width: 30 },
    { width: 18 },
    { width: 18 },
    { width: 18 },
    { width: 18 },
    { width: 14 },
    { width: 28 },
  ]

  sheet.addImage(imageId, { tl: { col: 0, row: 0 }, ext: { width: 120, height: 59 } })

  sheet.mergeCells(1, 3, 1, 8)
  sheet.getCell(1, 3).value = copy.byline
  sheet.getCell(1, 3).font = { bold: true, size: 11, color: { argb: WHITE } }
  sheet.getCell(1, 3).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: NAVY } }
  sheet.getCell(1, 3).alignment = { vertical: 'middle', indent: 1 }
  sheet.getRow(1).height = 26

  sheet.mergeCells(2, 3, 2, 8)
  sheet.getCell(2, 3).value = templateTitle
  sheet.getCell(2, 3).font = { bold: true, size: 20, color: { argb: WHITE } }
  sheet.getCell(2, 3).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: NAVY } }
  sheet.getCell(2, 3).alignment = { vertical: 'middle', wrapText: true, indent: 1 }
  sheet.getRow(2).height = 44

  styleSubtitle(sheet, 4, copy.how)
  sheet.mergeCells(5, 1, 7, 8)
  sheet.getCell(5, 1).value = copy.howSteps.map((step, index) => `${index + 1}. ${step}`).join('\n')
  sheet.getCell(5, 1).font = { size: 10, color: { argb: SLATE } }
  sheet.getCell(5, 1).alignment = { wrapText: true, vertical: 'top', indent: 1 }

  styleSubtitle(sheet, 9, copy.what)
  styleBody(sheet, 10, copy.whatBody, 8, 42)

  styleSubtitle(sheet, 12, copy.commercial)
  styleBody(sheet, 13, copy.commercialBody, 8, 42)
  styleBody(sheet, 14, copy.services.join(' · '), 8, 24)

  const links = [
    { label: 'Email', value: copy.email, hyperlink: `mailto:${copy.email}` },
    { label: 'Site', value: copy.site, hyperlink: `https://${copy.site}` },
    { label: 'LinkedIn', value: copy.linkedin, hyperlink: `https://${copy.linkedin}` },
  ]
  links.forEach((link, index) => {
    const row = 16 + index
    sheet.getCell(row, 2).value = link.label
    sheet.getCell(row, 2).font = { bold: true, size: 10, color: { argb: NAVY } }
    sheet.getCell(row, 3).value = { text: link.value, hyperlink: link.hyperlink }
    sheet.getCell(row, 3).font = { size: 10, color: { argb: BLUE }, underline: true }
    sheet.mergeCells(row, 3, row, 8)
  })

  sheet.mergeCells(20, 1, 20, 8)
  sheet.getCell(20, 1).value = copy.license
  sheet.getCell(20, 1).font = { size: 9, italic: true, color: { argb: SLATE } }
  sheet.getCell(20, 1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: SILVER } }
  sheet.getCell(20, 1).alignment = { vertical: 'middle', indent: 1 }
  sheet.getRow(20).height = 24

  sheet.pageSetup = { orientation: 'portrait', fitToPage: true, fitToWidth: 1, fitToHeight: 1 }
  return sheet
}

function buildCompany(workbook, copy) {
  const sheet = workbook.addWorksheet(copy.companySheet, {
    properties: { tabColor: { argb: BLUE } },
  })
  sheet.columns = [{ width: 2 }, { width: 26 }, { width: 84 }]
  styleTitleBand(sheet, copy.brand, 3)

  const rows = [
    [copy.what, copy.whatBody],
    [copy.commercial, copy.commercialBody],
    [copy.services.join(' · '), ''],
    [copy.start, copy.email],
    ['Site', copy.site],
    ['LinkedIn', copy.linkedin],
    [copy.license, ''],
  ]
  let row = 4
  for (const [label, value] of rows) {
    sheet.getCell(row, 2).value = label
    sheet.getCell(row, 2).font = { bold: true, size: 10, color: { argb: NAVY } }
    sheet.getCell(row, 2).alignment = { wrapText: true, vertical: 'top' }
    sheet.getCell(row, 3).value = value || null
    sheet.getCell(row, 3).font = { size: 10, color: { argb: SLATE } }
    sheet.getCell(row, 3).alignment = { wrapText: true, vertical: 'top' }
    sheet.getRow(row).height = value ? 34 : 20
    row += 1
  }

  const emailRow = sheet.getCell('C7')
  emailRow.value = { text: copy.email, hyperlink: `mailto:${copy.email}` }
  emailRow.font = { size: 10, color: { argb: BLUE }, underline: true }

  sheet.pageSetup = { orientation: 'portrait', fitToPage: true, fitToWidth: 1, fitToHeight: 1 }
  return sheet
}

function buildChecklist(workbook, copy, parsed, title) {
  const sheet = workbook.addWorksheet(title.slice(0, 31))
  sheet.columns = [
    { width: 5 },
    { width: 62 },
    { width: 17 },
    { width: 20 },
    { width: 36 },
  ]
  styleTitleBand(sheet, parsed.title, 5)

  const hasChecks = parsed.sections.some((section) => section.checks.length > 0)
  const sections = parsed.sections.filter((section) => {
    if (hasChecks) return section.checks.length > 0
    if (/^(score|pontuação|puntuación)$/i.test(section.heading)) return false
    return section.items.length > 0
  })

  sheet.getCell(3, 1).value = copy.progress
  sheet.getCell(3, 1).font = { bold: true, size: 10, color: { argb: NAVY } }
  styleHeaderRow(sheet, 5, ['#', copy.item, copy.status, copy.owner, copy.notes])
  let row = 6
  let counter = 1
  for (const section of sections) {
    if (section.heading) {
      styleSectionRow(sheet, row, section.heading, 5)
      row += 1
    }
    const items = hasChecks ? section.checks : section.items
    for (const item of items) {
      styleBodyRow(sheet, row, [counter, item, '', '', ''], 5)
      counter += 1
      row += 1
    }
  }

  const lastDataRow = row - 1
  const validationEnd = Math.min(Math.max(lastDataRow + 20, 60), 120)
  sheet.getCell(3, 2).value = {
    formula: `=COUNTIF(C6:C${validationEnd},"${copy.statuses[3]}")`,
    result: 0,
  }
  sheet.getCell(3, 2).numFmt = '0'
  sheet.getCell(3, 2).font = { bold: true, color: { argb: NAVY } }
  sheet.getCell(3, 3).value = copy.total
  sheet.getCell(3, 3).font = { size: 10, color: { argb: SLATE } }
  sheet.getCell(3, 4).value = { formula: `=COUNTA(B6:B${validationEnd})`, result: 0 }
  sheet.getCell(3, 4).numFmt = '0'
  sheet.getCell(3, 4).font = { bold: true, color: { argb: NAVY } }
  sheet.getCell(3, 5).value = { formula: '=IFERROR(B3/D3,0)', result: 0 }
  sheet.getCell(3, 5).numFmt = '0%'
  sheet.getCell(3, 5).font = { bold: true, color: { argb: NAVY } }

  addStatusValidation(sheet, 3, 6, validationEnd, copy.statuses)
  addStatusFormatting(sheet, 'C', 6, validationEnd, copy.statuses)
  configureSheet(sheet, 5)
  return sheet
}

function buildScoring(workbook, copy, parsed) {
  const introTable = parsed.sections[0]?.tables?.[0] ?? []
  const criteria = introTable
    .slice(1)
    .filter((row) => row.length >= 2 && row[0])
    .map((row) => ({
      criterion: row[0],
      weight: percentFrom(row[1]),
      good: row[2] ?? '',
    }))

  const criteriaSheet = workbook.addWorksheet(copy.criteriaSheet.slice(0, 31))
  criteriaSheet.columns = [{ width: 5 }, { width: 30 }, { width: 12 }, { width: 72 }]
  styleTitleBand(criteriaSheet, `${parsed.title} · ${copy.criteriaSheet}`, 4)
  styleHeaderRow(criteriaSheet, 4, ['#', copy.criterion, copy.weight, copy.good])
  criteria.forEach((entry, index) => {
    const row = 5 + index
    styleBodyRow(criteriaSheet, row, [index + 1, entry.criterion, entry.weight, entry.good], 4)
    criteriaSheet.getCell(row, 3).numFmt = '0%'
  })
  configureSheet(criteriaSheet, 4)

  const scoringSection = parsed.sections.find((section) =>
    /scoring|pontuação|puntuación/i.test(section.heading),
  )
  const scoringTable = scoringSection?.tables?.[0] ?? []
  const example = scoringTable[1] ?? ['Example', '3', '3', '3', '3', '3', '3.0', '']

  const sheet = workbook.addWorksheet(copy.scoringSheet.slice(0, 31))
  sheet.columns = [
    { width: 34 },
    { width: 12 },
    { width: 12 },
    { width: 14 },
    { width: 14 },
    { width: 10 },
    { width: 16 },
    { width: 34 },
  ]
  styleTitleBand(sheet, `${parsed.title} · ${copy.scoringSheet}`, 8)
  styleBody(sheet, 2, copy.scoreHint, 8, 28)
  styleHeaderRow(sheet, 5, [
    copy.useCase,
    'Value',
    'Data',
    'Feasibility',
    'Evidence',
    'Risk',
    copy.weighted,
    copy.notes,
  ])

  const firstCriteriaRow = 5
  const lastCriteriaRow = firstCriteriaRow + Math.max(criteria.length - 1, 0)
  const weightRefs = criteria.map(
    (_, index) => `Criteria!$C$${firstCriteriaRow + index}`,
  )
  const formulaFor = (row) =>
    `=IF(COUNT(B${row}:F${row})<5,"",ROUND(${['B', 'C', 'D', 'E', 'F']
      .map((column, index) => `${column}${row}*${weightRefs[index] ?? '0'}`)
      .join('+')},1))`

  const exampleValues = example.slice(1, 6).map((value) => numberFrom(value) || null)
  styleBodyRow(
    sheet,
    6,
    [
      example[0],
      ...exampleValues,
      { formula: formulaFor(6), result: numberFrom(example[6]) },
      example[7] ?? copy.exampleNote,
    ],
    8,
  )
  for (let row = 7; row <= 12; row += 1) {
    styleBodyRow(sheet, row, ['', null, null, null, null, null, { formula: formulaFor(row), result: null }, ''], 8)
  }

  for (let row = 6; row <= 12; row += 1) {
    for (let column = 2; column <= 6; column += 1) {
      sheet.getCell(row, column).dataValidation = {
        type: 'whole',
        operator: 'between',
        formulae: [1, 5],
        allowBlank: true,
        showErrorMessage: true,
        errorTitle: 'Score 1 to 5',
        error: 'Use a whole number from 1 (weak) to 5 (strong).',
      }
    }
  }
  sheet.addConditionalFormatting({
    ref: 'G6:G12',
    rules: [
      {
        type: 'colorScale',
        cfvo: [
          { type: 'min' },
          { type: 'percentile', value: 50 },
          { type: 'max' },
        ],
        color: [{ argb: 'FFFDE8E8' }, { argb: 'FFFFF4E5' }, { argb: 'FFE7F6EC' }],
      },
    ],
  })

  const rulesSection = parsed.sections.find((section) =>
    /decision|decisão|decisión/i.test(section.heading),
  )
  if (rulesSection && rulesSection.items.length > 0) {
    let row = 14
    styleSubtitle(sheet, row, copy.decisionRules)
    row += 1
    for (const item of rulesSection.items) {
      sheet.mergeCells(row, 1, row, 8)
      const cell = sheet.getCell(row, 1)
      cell.value = `• ${item}`
      cell.font = { size: 10, color: { argb: SLATE } }
      cell.alignment = { wrapText: true, vertical: 'top' }
      sheet.getRow(row).height = 20
      row += 1
    }
  }

  configureSheet(sheet, 5)
  return sheet
}

function buildContract(workbook, copy, parsed) {
  const sheet = workbook.addWorksheet(copy.contractSheet.slice(0, 31))
  sheet.columns = [{ width: 24 }, { width: 36 }, { width: 62 }]
  styleTitleBand(sheet, parsed.title, 3)
  styleHeaderRow(sheet, 4, [copy.section, copy.field, copy.value])

  let row = 5
  for (const section of parsed.sections) {
    if (!section.heading) continue
    styleSectionRow(sheet, row, section.heading, 3)
    row += 1
    for (const item of section.items) {
      const separator = item.indexOf(':')
      const field = separator >= 0 ? item.slice(0, separator).trim() : item
      const value = separator >= 0 ? item.slice(separator + 1).trim() : ''
      styleBodyRow(sheet, row, ['', field, value], 3)
      sheet.getCell(row, 3).fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFF9FBFD' },
      }
      if (/severity|severidade|severidad/i.test(field)) {
        sheet.getCell(row, 3).dataValidation = {
          type: 'list',
          allowBlank: true,
          formulae: ['"Severity 1,Severity 2"'],
        }
      }
      row += 1
    }
    for (const paragraph of section.paragraphs) {
      styleBodyRow(sheet, row, ['', paragraph, ''], 3)
      row += 1
    }
  }

  configureSheet(sheet, 4)
  return sheet
}

function buildAdr(workbook, copy, parsed) {
  const sheet = workbook.addWorksheet(copy.adrSheet.slice(0, 31))
  sheet.columns = [{ width: 28 }, { width: 92 }]
  styleTitleBand(sheet, parsed.title, 2)
  styleHeaderRow(sheet, 4, [copy.section, copy.content])

  let row = 5
  for (const section of parsed.sections) {
    if (!section.heading) continue
    styleSectionRow(sheet, row, section.heading, 2)
    row += 1
    for (const paragraph of section.paragraphs) {
      styleBodyRow(sheet, row, ['', paragraph], 2)
      row += 1
    }
    for (const item of section.items) {
      styleBodyRow(sheet, row, ['', item], 2)
      if (/status/i.test(section.heading)) {
        sheet.getCell(row, 2).dataValidation = {
          type: 'list',
          allowBlank: true,
          formulae: ['"Proposed,Accepted,Superseded"'],
        }
      }
      row += 1
    }
  }

  configureSheet(sheet, 4)
  return sheet
}

async function main() {
  let count = 0
  for (const locale of LOCALES) {
    const dir = path.join(RESOURCES, locale)
    if (!fs.existsSync(dir)) throw new Error(`missing resources directory: ${dir}`)
    const files = fs.readdirSync(dir).filter((file) => file.endsWith('.md')).sort()
    const copy = resourcesCopy[locale]
    if (!copy) throw new Error(`missing workbook copy for ${locale}`)

    for (const file of files) {
      const slug = file.replace(/\.md$/, '')
      const markdown = fs.readFileSync(path.join(dir, file), 'utf8')
      const parsed = parseMarkdown(markdown)

      const workbook = new ExcelJS.Workbook()
      workbook.creator = copy.brand
      workbook.company = copy.brand
      workbook.title = parsed.title
      workbook.created = new Date('2026-11-30T00:00:00Z')
      workbook.modified = new Date('2026-11-30T00:00:00Z')
      workbook.calcProperties.fullCalcOnLoad = true
      const logoImageId = workbook.addImage({ filename: LOGO, extension: 'png' })

      // Builders add sheets to this workbook.
      buildCover(workbook, copy, logoImageId, parsed.title)
      buildCompany(workbook, copy)
      if (slug.includes('scoring')) buildScoring(workbook, copy, parsed)
      else if (slug.includes('contract')) buildContract(workbook, copy, parsed)
      else if (slug.includes('architecture-decision')) buildAdr(workbook, copy, parsed)
      else buildChecklist(workbook, copy, parsed, parsed.title)

      const out = path.join(dir, `${slug}.xlsx`)
      await workbook.xlsx.writeFile(out)
      count += 1
      console.log(`xlsx: ${locale}/${slug}.xlsx`)
    }
  }
  console.log(`${count} workbooks written`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
