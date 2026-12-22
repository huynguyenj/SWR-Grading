import { FiAlertCircle } from 'react-icons/fi'
import type { ImportStudentResultType } from '../types/semester'

interface ImportStudentErrorTableProps {
  result: ImportStudentResultType
}

export default function ImportStudentErrorTable({ result }: ImportStudentErrorTableProps) {
  return (
    <div className="rounded-lg border border-danger/30 bg-danger/5 p-3">
      <div className="flex items-start gap-2">
        <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
        <div>
          <p className="text-sm font-medium text-danger">
            Có {result.failureCount}/{result.totalRows} dòng bị lỗi
          </p>
          <p className="mt-0.5 text-xs text-text-secondary">
            Đã lưu thành công {result.successCount} dòng. Sửa các dòng dưới đây trong file Excel rồi upload lại.
          </p>
        </div>
      </div>

      <div className="mt-3 max-h-64 overflow-auto rounded-md border border-border-default bg-bg-primary">
        <table className="w-full text-xs">
          <thead className="sticky top-0">
            <tr className="border-b border-border-default bg-bg-muted text-left">
              <th className="px-3 py-2 font-medium text-text-secondary">MSSV</th>
              <th className="px-3 py-2 font-medium text-text-secondary">Mã giảng viên</th>
              <th className="px-3 py-2 font-medium text-text-secondary">Lý do</th>
            </tr>
          </thead>
          <tbody>
            {result.errors.map((error, index) => (
              <tr
                key={`${error.rowIndex}-${index}`}
                className="border-b border-border-default last:border-0"
              >
                <td className="px-3 py-2 text-text-secondary">{error.studentCode || '—'}</td>
                <td className="px-3 py-2 text-text-secondary">{error.staffCode || '—'}</td>
                <td className="px-3 py-2 text-danger">{error.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
