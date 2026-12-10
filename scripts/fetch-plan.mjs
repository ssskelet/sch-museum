// Загружает план работы музея с официального сайта школы.
// Запуск: npm run plan:update (вызывается и перед сборкой).
// Если сайт недоступен или разметка изменилась — оставляет прежний файл.

import { writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const URL_PAGE = 'https://sch207.minsk.edu.by/ru/main.aspx?guid=117291'
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'plan.json')

const ENTITIES = {
  laquo: '«',
  raquo: '»',
  ldquo: '“',
  rdquo: '”',
  bdquo: '„',
  lsquo: '‘',
  rsquo: '’',
  ndash: '–',
  mdash: '—',
  minus: '−',
  hellip: '…',
  nbsp: ' ',
  bull: '•',
  middot: '·',
  dagger: '†',
  copy: '©',
  reg: '®',
  trade: '™',
  deg: '°',
  plusmn: '±',
  times: '×',
  divide: '÷',
  frac12: '½',
  euro: '€',
  rarr: '→',
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
}

function decodeEntities(value) {
  return value.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, entity) => {
    if (entity[0] === '#') {
      const code =
        entity[1].toLowerCase() === 'x'
          ? parseInt(entity.slice(2), 16)
          : parseInt(entity.slice(1), 10)
      return Number.isFinite(code) ? String.fromCodePoint(code) : match
    }
    return ENTITIES[entity.toLowerCase()] ?? match
  })
}

function clean(html) {
  return decodeEntities(
    html
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<li\b[^>]*>/gi, ' ')
      .replace(/<[^>]+>/g, ''),
  )
    .replace(/[\u200b\ufeff]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function toSentenceCase(title) {
  const lower = title.toLocaleLowerCase('ru')
  return title.charAt(0) + lower.slice(1)
}

function parsePlan(html) {
  const start = html.search(/<h2[^>]*>\s*План работы исторического/i)
  if (start === -1) throw new Error('Не найден заголовок плана работы')

  const blockStart = html.indexOf('<div class="post spoiler"', start)
  if (blockStart === -1) throw new Error('Не найден блок плана работы')

  const blockEnd = html.indexOf('<div class="entry', blockStart)
  const block = html.slice(blockStart, blockEnd === -1 ? undefined : blockEnd)

  const pageText = clean(block)
  const yearMatch = pageText.match(/на (\d{4}\/\d{4}) учебный год/)
  const goalMatch = pageText.match(/Цель:\s*(.+?)(?:\s*Задачи:|$)/)

  const tasksBlock = pageText.match(/Задачи:\s*(.+?)(?:\s*ОРГАНИЗАЦИОННАЯ|\s*ИНСТРУКТИВНО)/)
  const tasks = tasksBlock
    ? tasksBlock[1]
        .split(/(?<=;)\s+/)
        .map((task) => task.trim())
        .filter(Boolean)
    : []

  const sections = []
  let currentHeading = ''

  const token = /<p[^>]*style="[^"]*text-align:\s*center;?[^"]*"[^>]*>([\s\S]*?)<\/p>|<table\b[^>]*>([\s\S]*?)<\/table>/gi
  let match

  while ((match = token.exec(block))) {
    if (match[1] !== undefined) {
      currentHeading = clean(match[1])
      continue
    }

    const table = match[2]
    const rows = []
    const rowRe = /<tr\b[^>]*>([\s\S]*?)<\/tr>/gi
    let rowMatch

    while ((rowMatch = rowRe.exec(table))) {
      const cells = []
      const cellRe = /<td\b[^>]*>([\s\S]*?)<\/td>/gi
      let cellMatch
      while ((cellMatch = cellRe.exec(rowMatch[1]))) {
        cells.push(clean(cellMatch[1]))
      }
      if (!cells.length) continue

      if (/^№$/.test(cells[0]) || /^Дата$/i.test(cells[1] || '')) continue
      if (!cells[2]) continue

      rows.push({
        date: cells[1] || '',
        event: cells[2],
        place: cells[3] || '',
        responsible: cells[4] || '',
        note: cells[5] || '',
      })
    }

    if (!rows.length) continue
    sections.push({
      title: toSentenceCase(currentHeading || 'Мероприятия'),
      rows,
    })
  }

  if (sections.length < 4) throw new Error('Разобрано слишком мало разделов плана')

  return {
    title: 'План работы исторического (общеисторического) музея «Память поколений»',
    year: yearMatch ? `${yearMatch[1]} учебный год` : '',
    source: URL_PAGE,
    goal: goalMatch ? goalMatch[1].trim() : '',
    tasks,
    sections,
  }
}

async function main() {
  try {
    const response = await fetch(URL_PAGE, {
      headers: { 'User-Agent': 'sch-museum site plan updater' },
      signal: AbortSignal.timeout(25_000),
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)

    const html = await response.text()
    const plan = parsePlan(html)
    plan.updatedAt = new Date().toISOString().slice(0, 10)

    const rowsTotal = plan.sections.reduce((sum, section) => sum + section.rows.length, 0)
    if (rowsTotal < 20) throw new Error(`Слишком мало строк плана: ${rowsTotal}`)

    await writeFile(OUT, `${JSON.stringify(plan, null, 2)}\n`, 'utf8')
    console.log(`План обновлён: ${plan.sections.length} разделов, ${rowsTotal} мероприятий`)
  } catch (error) {
    console.warn(`Не удалось обновить план (${error.message}). Используется сохранённая версия.`)
  }
}

main()
