import { useState, type ReactNode } from 'react'
import Pagination from '@/components/ui/pagination'

export interface Column<T> {
  header: string
  value: (row: T) => string | number
  cell?: (row: T) => ReactNode
}

interface SortableTableProps<T> {
  columns: Column<T>[]
  rows: T[]
  rowKey: (row: T) => string
  actions: (row: T) => ReactNode
  initialSort: { column: number; direction: 1 | -1 }
}

const PAGE_SIZE = 10

export default function SortableTable<T>({ columns, rows, rowKey, actions, initialSort }: SortableTableProps<T>) {
  const [sort, setSort] = useState(initialSort)
  const [page, setPage] = useState(1)

  const sorted = [...rows].sort((a, b) => {
    const x = columns[sort.column].value(a)
    const y = columns[sort.column].value(b)
    return sort.direction * (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'vi'))
  })
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const current = Math.min(page, totalPages)

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-lg border border-border-default bg-bg-primary">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-bg-muted/50 text-xs uppercase text-text-secondary">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={column.header}
                  className="px-3 py-3 font-medium"
                  aria-sort={sort.column === index ? (sort.direction > 0 ? 'ascending' : 'descending') : 'none'}
                >
                  <button
                    type="button"
                    className="uppercase transition-colors hover:text-brand-orange"
                    onClick={() =>
                      setSort({ column: index, direction: sort.column === index ? (sort.direction > 0 ? -1 : 1) : 1 })
                    }
                  >
                    {column.header} {sort.column === index ? (sort.direction > 0 ? '▲' : '▼') : '↕'}
                  </button>
                </th>
              ))}
              <th />
            </tr>
          </thead>
          <tbody>
            {sorted.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE).map((row) => (
              <tr key={rowKey(row)} className="border-t border-border-default transition-colors hover:bg-bg-muted/40">
                {columns.map((column) => (
                  <td key={column.header} className="px-3 py-3">
                    {column.cell ? column.cell(row) : column.value(row)}
                  </td>
                ))}
                <td className="px-3 py-3">
                  <div className="flex justify-end gap-1">{actions(row)}</div>
                </td>
              </tr>
            ))}
            {sorted.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="px-3 py-8 text-center text-text-muted">
                  Không tìm thấy kết quả
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <Pagination
          currentPage={current}
          totalPages={totalPages}
          totalItems={sorted.length}
          pageSize={PAGE_SIZE}
          onPageChange={setPage}
        />
      )}
    </div>
  )
}
