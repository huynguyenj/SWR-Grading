import { useEffect, useState } from 'react'

const PAGE_STYLE =
  '<style>body{font-family:serif;line-height:1.6;margin:24px}table{border-collapse:collapse}td,th{border:1px solid #999;padding:4px 8px}img{max-width:100%}</style>'

// Question headings of the answer template, e.g. "Q2 (2.5 points):".
const QUESTION = /^\s*Q(\d+)\s*\(\s*(\d+(?:[.,]\d+)?)\s*(?:points?|điểm|đ)\s*\)/i

function findQuestions(html: string) {
  const blocks = new DOMParser().parseFromString(html, 'text/html').querySelectorAll('p,h1,h2,h3,h4,h5,h6,li')
  const points = new Map<string, number>()
  blocks.forEach((block) => {
    const match = QUESTION.exec(block.textContent ?? '')
    if (match) points.set(match[1], Number(match[2].replace(',', '.')))
  })
  return { count: points.size, total: [...points.values()].reduce((sum, p) => sum + p, 0) }
}

interface DocxViewProps {
  load: () => Promise<Blob>
  className: string
  checkQuestions?: boolean
  onSettled?: () => void
}

// Renders one .docx. It reads the file once, so give it a `key` when the file changes.
export default function DocxView({ load, className, checkQuestions, onSettled }: DocxViewProps) {
  const [source] = useState(() => ({ load, onSettled }))
  const [html, setHtml] = useState<string>()
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    source
      .load()
      .then(async (blob) => (await import('mammoth')).default.convertToHtml({ arrayBuffer: await blob.arrayBuffer() }))
      .then((result) => active && setHtml(result.value))
      .catch(() => active && setFailed(true))
      .finally(() => active && source.onSettled?.())
    return () => {
      active = false
    }
  }, [source])

  if (failed) return <p className="text-sm text-danger">Không xem trước được file này.</p>
  if (html === undefined) return <p className="text-sm text-text-secondary">Đang đọc file...</p>

  const questions = checkQuestions ? findQuestions(html) : undefined
  return (
    <div className="space-y-2">
      {questions &&
        (questions.count > 0 ? (
          <p className="text-sm text-text-secondary">
            Tìm thấy {questions.count} câu, tổng {Math.round(questions.total * 100) / 100} điểm.
          </p>
        ) : (
          <p className="rounded-md border border-warning/40 bg-warning/10 px-3 py-2 text-sm">
            Không thấy câu nào dạng "Q1 (… points)". File này có thể không phải mẫu bài làm, hãy xem kỹ trước khi tải lên.
          </p>
        ))}
      {/* sandbox="" blocks scripts and links that a crafted document could carry. */}
      <iframe title="Xem trước" sandbox="" srcDoc={PAGE_STYLE + html} className={`w-full rounded-md border border-border-default bg-white ${className}`} />
    </div>
  )
}
