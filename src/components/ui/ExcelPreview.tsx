import { useEffect, useState } from 'react'
import { FiAlertCircle, FiGrid } from 'react-icons/fi'
import { cn } from '@/utils/cn'
import { readExcelFile, toExcelColumnName, type ExcelSheetData } from '@/utils/excel'

interface ExcelPreviewProps {
  /** File người dùng chọn hoặc Blob tải từ API. null/undefined thì không hiển thị gì */
  file?: File | Blob | null
  /** Số dòng tối đa hiển thị mỗi sheet (mặc định 100) để tránh render quá nặng */
  maxRows?: number
  /** Dòng đầu tiên là tiêu đề cột (mặc định true) */
  firstRowAsHeader?: boolean
  /** Chiều cao tối đa vùng bảng, class Tailwind (mặc định max-h-80) */
  maxHeightClassName?: string
  className?: string
}

/**
 * Xem trước nội dung file Excel ngay trên trình duyệt.
 *
 * ```tsx
 * <ExcelPreview file={selectedFile} />
 * <ExcelPreview file={blobFromApi} maxRows={50} firstRowAsHeader={false} />
 * ```
 */
export default function ExcelPreview({
  file,
  maxRows = 100,
  firstRowAsHeader = true,
  maxHeightClassName = 'max-h-80',
  className,
}: ExcelPreviewProps) {
  const [sheets, setSheets] = useState<ExcelSheetData[]>([])
  const [activeSheet, setActiveSheet] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    // Bỏ kết quả của lần đọc cũ nếu file đổi trong lúc đang đọc
    let ignore = false

    const readFile = async () => {
      setSheets([])
      setActiveSheet(0)
      setError('')
      if (!file) return

      setLoading(true)
      try {
        const result = await readExcelFile(file)
        if (!ignore) setSheets(result)
      } catch {
        if (!ignore) setError('Không đọc được nội dung file Excel.')
      } finally {
        if (!ignore) setLoading(false)
      }
    }
    readFile()

    return () => {
      ignore = true
    }
  }, [file])

  if (!file) return null

  if (loading) {
    return (
      <div className={cn('flex items-center justify-center gap-2 rounded-lg border border-border-default py-8 text-sm text-text-secondary', className)}>
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-brand-orange border-t-transparent" />
        Đang đọc file...
      </div>
    )
  }

  if (error) {
    return (
      <div className={cn('flex items-center gap-2 rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger', className)}>
        <FiAlertCircle className="h-4 w-4 shrink-0" />
        {error}
      </div>
    )
  }

  const sheet = sheets[activeSheet]
  if (!sheet) return null

  const headerRow = firstRowAsHeader ? sheet.rows[0] : undefined
  const bodyRows = firstRowAsHeader ? sheet.rows.slice(1) : sheet.rows
  const visibleRows = bodyRows.slice(0, maxRows)
  const columnCount = sheet.rows[0]?.length ?? 0

  return (
    <div className={cn('rounded-lg border border-border-default bg-bg-primary', className)}>
      {/* Header: thông tin + chọn sheet */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-default px-3 py-2">
        <div className="flex items-center gap-1.5 text-sm font-medium text-text-primary">
          <FiGrid className="h-4 w-4 text-brand-orange" />
          Xem trước nội dung
          <span className="text-xs font-normal text-text-muted">
            ({bodyRows.length} dòng{columnCount ? `, ${columnCount} cột` : ''})
          </span>
        </div>

        {sheets.length > 1 && (
          <div className="flex flex-wrap gap-1">
            {sheets.map((item, index) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setActiveSheet(index)}
                className={cn(
                  'rounded-md px-2 py-1 text-xs font-medium transition-colors',
                  index === activeSheet
                    ? 'bg-brand-orange text-text-on-brand'
                    : 'text-text-secondary hover:bg-bg-muted',
                )}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {sheet.rows.length === 0 ? (
        <p className="py-8 text-center text-sm text-text-muted">Sheet này không có dữ liệu.</p>
      ) : (
        <div className={cn('overflow-auto', maxHeightClassName)}>
          <table className="w-full text-xs">
            <thead className="sticky top-0 z-10">
              <tr className="border-b border-border-default bg-bg-muted text-left">
                <th className="w-10 px-2 py-2 text-center font-medium text-text-muted">#</th>
                {Array.from({ length: columnCount }, (_, index) => (
                  <th key={index} className="whitespace-nowrap px-3 py-2 font-medium text-text-secondary">
                    {headerRow?.[index] || toExcelColumnName(index)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-b border-border-default last:border-0 hover:bg-bg-muted/40">
                  <td className="px-2 py-1.5 text-center text-text-muted">
                    {/* Số dòng giống trong Excel */}
                    {rowIndex + (firstRowAsHeader ? 2 : 1)}
                  </td>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="max-w-64 px-3 py-1.5 align-top text-text-primary">
                      <span className="line-clamp-3 whitespace-pre-wrap break-words">{cell}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {bodyRows.length > maxRows && (
        <p className="border-t border-border-default px-3 py-2 text-xs text-text-muted">
          Chỉ hiển thị {maxRows}/{bodyRows.length} dòng đầu tiên.
        </p>
      )}
    </div>
  )
}
