"use client";
import React from 'react'
import { renderRichText } from './richText'

const toRoman = (num, uppercase = false) => {
  if (num <= 0) return ''
  const map = [
    [1000, 'm'], [900, 'cm'], [500, 'd'], [400, 'cd'],
    [100, 'c'], [90, 'xc'], [50, 'l'], [40, 'xl'],
    [10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']
  ]
  let n = num
  let out = ''
  for (const [value, numeral] of map) {
    while (n >= value) {
      out += numeral
      n -= value
    }
  }
  return uppercase ? out.toUpperCase() : out
}

const renderListBlock = (items, type, options) => {
  const normalizedRaw = (type ?? 'decimal')
  const normalized = normalizedRaw.toString().toLowerCase()
  const startAt = options?.startAt
  const labelFormat = typeof options?.labelFormat === 'string' && options.labelFormat.includes('{label}')
    ? options.labelFormat
    : null

  const isSingleLetter = typeof normalizedRaw === 'string' && normalizedRaw.length === 1 && /[a-z]/i.test(normalizedRaw)
  const isKnown =
    ['alpha', 'lower-alpha', 'upper-alpha', 'roman', 'lower-roman', 'upper-roman', 'decimal', 'disc'].includes(normalized) ||
    isSingleLetter

  if (!isKnown) {
    return (
      <ul className="list-disc pl-4 space-y-2 text-gray-700 text-sm lg:text-base">
        {items.map((item, liIdx) => (
          <li key={liIdx}>{renderRichText(item)}</li>
        ))}
      </ul>
    )
  }

  const formatLabel = (raw) => {
    if (labelFormat) return labelFormat.replace('{label}', raw)
    return normalized === 'disc' ? raw : `${raw}.`
  }

  let alphaStartChar = null
  if (isSingleLetter) alphaStartChar = normalizedRaw
  if (typeof startAt === 'string' && /^[a-z]$/i.test(startAt)) alphaStartChar = startAt

  const numericStartIndex = typeof startAt === 'number' && isFinite(startAt) ? Math.max(1, Math.floor(startAt)) : 1

  return (
    <ol className="space-y-2 text-gray-700 text-sm lg:text-base list-none pl-0">
      {items.map((item, liIdx) => {
        const idx = liIdx + 1
        let rawLabel
        switch (true) {
          case isSingleLetter: {
            const base = /[A-Z]/.test(alphaStartChar) ? alphaStartChar.charCodeAt(0) : alphaStartChar.toLowerCase().charCodeAt(0)
            const code = base + (idx - 1)
            const ch = String.fromCharCode(code)
            rawLabel = /[A-Z]/.test(alphaStartChar) ? ch.toUpperCase() : ch.toLowerCase()
            break
          }
          case normalized === 'upper-alpha': {
            const base = (typeof startAt === 'string' && /^[A-Z]$/.test(startAt)) ? startAt.charCodeAt(0) - 1 : 64
            rawLabel = String.fromCharCode(base + idx)
            break
          }
          case normalized === 'alpha' || normalized === 'lower-alpha': {
            const base = (typeof startAt === 'string' && /^[a-z]$/.test(startAt)) ? startAt.charCodeAt(0) - 1 : 96
            rawLabel = String.fromCharCode(base + idx)
            break
          }
          case normalized === 'upper-roman': {
            rawLabel = toRoman(numericStartIndex + liIdx, true)
            break
          }
          case normalized === 'roman' || normalized === 'lower-roman': {
            rawLabel = toRoman(numericStartIndex + liIdx, false)
            break
          }
          case normalized === 'disc': {
            rawLabel = '•'
            break
          }
          case normalized === 'decimal':
          default: {
            rawLabel = String(numericStartIndex + liIdx)
          }
        }
        const finalLabel = formatLabel(rawLabel)
        return (
          <li key={liIdx} className="grid grid-cols-[auto_1fr] gap-2.5">
            <span className="text-primary font-bold">{finalLabel}</span>
            <span>{renderRichText(item)}</span>
          </li>
        )
      })}
    </ol>
  )
}

const renderContentBlocks = (content) => {
  if (!Array.isArray(content) || content.length === 0) return null
  return (
    <div className="mt-3 space-y-4">
      {content.map((block, idx) => {
        if (block && typeof block === 'object' && typeof block.subHeading === 'string') {
          return (
            <h3 key={idx} className="text-lg md:text-xl font-semibold text-primary mt-4">
              {renderRichText(block.subHeading)}
            </h3>
          )
        }

        if (typeof block === 'string') {
          return (
            <p key={idx} className="text-gray-700 leading-7 text-sm lg:text-base">
              {renderRichText(block)}
            </p>
          )
        }

        if (block?.type === 'paragraphs' && Array.isArray(block.items)) {
          return (
            <div key={idx} className="space-y-4">
              {block.items.map((p, pIdx) => (
                <p key={pIdx} className="text-gray-700 leading-7 text-sm lg:text-base">
                  {renderRichText(p)}
                </p>
              ))}
            </div>
          )
        }

        if (block?.type === 'list' && Array.isArray(block.items)) {
          return (
            <div key={idx} className="mt-4">
              {renderListBlock(block.items, block.listType, { startAt: block.startAt, labelFormat: block.labelFormat })}
            </div>
          )
        }

        if (block?.type === 'lists' && (Array.isArray(block.blocks) || Array.isArray(block.lists))) {
          const groups = Array.isArray(block.blocks) ? block.blocks : block.lists
          return (
            <div key={idx} className="mt-4 space-y-4">
              {groups.map((lb, bi) => {
                const items = Array.isArray(lb) ? lb : Array.isArray(lb?.items) ? lb.items : []
                const type = Array.isArray(lb) ? undefined : lb?.listType
                const startAt = Array.isArray(lb) ? undefined : lb?.startAt
                const labelFormat = Array.isArray(lb) ? undefined : lb?.labelFormat
                return <div key={bi}>{renderListBlock(items, type, { startAt, labelFormat })}</div>
              })}
            </div>
          )
        }


        if (block?.type === 'table' && Array.isArray(block.table)) {
          return (
            <div key={idx} className="overflow-x-auto mt-4">
              {block.table.map((tbl, tIdx) => (
                <table key={tIdx} className="min-w-full border-collapse border border-gray-300 text-sm lg:text-base">
                  <thead>
                    <tr className="bg-gray-100">
                      {tbl.columns?.map((col, cIdx) => (
                        <th key={cIdx} className="border border-gray-300 p-2 font-semibold text-left text-sm text-dark">
                          {renderRichText(col)}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {tbl.body?.map((row, rIdx) => (
                      <tr key={rIdx} className="odd:bg-white even:bg-gray-50">
                        {row.map((cell, cellIdx) => (
                          <td key={cellIdx} className="border border-gray-300 p-2 text-sm text-dark">
                            {renderRichText(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              ))}
            </div>
          )
        }

        return null
      })}
    </div>
  )
}

const PolicySections = ({ sections }) => {
  if (!Array.isArray(sections) || sections.length === 0) return null
  return (
    <div className="lg:mt-10 mt-6 md:space-y-10 space-y-6">
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-24">
          {section.heading ? (
            <h2 className="text-2xl md:text-3xl font-semibold text-primary mb-5">
              {section.heading}
            </h2>
          ) : null}

          {(() => {
            const hasContent = Array.isArray(section.content) && section.content.length > 0
            if (hasContent) return renderContentBlocks(section.content)

            const synthesized = []
            if (Array.isArray(section.paragraphs) && section.paragraphs.length > 0) {
              synthesized.push({ type: 'paragraphs', items: section.paragraphs })
            }
            if (Array.isArray(section.list) && section.list.length > 0) {
              synthesized.push({
                type: 'list',
                listType: section.listType,
                startAt: section.startAt,
                labelFormat: section.labelFormat,
                items: section.list,
              })
            }
            if (Array.isArray(section.lists) && section.lists.length > 0) {
              synthesized.push({ type: 'lists', blocks: section.lists })
            }
            if (Array.isArray(section.appendParagraphs) && section.appendParagraphs.length > 0) {
              synthesized.push({ type: 'paragraphs', items: section.appendParagraphs })
            }
            return synthesized.length > 0 ? renderContentBlocks(synthesized) : null
          })()}
        </section>
      ))}
    </div>
  )
}

export default PolicySections
