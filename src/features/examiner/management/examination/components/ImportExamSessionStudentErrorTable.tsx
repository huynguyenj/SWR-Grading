import { FiAlertCircle } from 'react-icons/fi'
import type { ImportExamSessionStudentResultType } from '../types/exam_session'

interface ImportExamSessionStudentErrorTableProps {
  result: ImportExamSessionStudentResultType
}

/** Bảng các dòng lỗi khi import sinh viên vào đợt thi (giống ImportStudentErrorTable của semester) */
export default function ImportExamSessionStudentErrorTable({
  result,
}: ImportExamSessionStudentErrorTableProps) {
  return (
    <div className="rounded-lg border border-danger/30 bg-danger/5 p-3">
      <div className="flex items-start gap-2">
        <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
        <div>
          <p className="text-sm font-medium text-danger">
            Có {result.errorCount}/{result.totalRows} dòng bị lỗi
          </p>
          <p className="mt-0.5 text-xs text-text-secondary">
            Đã import thành công {result.importedCount} dòng, bỏ qua {result.skippedCount} dòng. Sửa các dòng
            dưới đây trong file Excel rồi upload lại.
          </p>
        </div>
      </div>

      <div className="mt-3 max-h-64 overflow-auto rounded-md border border-border-default bg-bg-primary">
        <table className="w-full text-xs">
          <thead className="sticky top-0">
            <tr className="border-b border-border-default bg-bg-muted text-left">
              <th className="px-3 py-2 font-medium text-text-secondary">Dòng</th>
              <th className="px-3 py-2 font-medium text-text-secondary">MSSV</th>
              <th className="px-3 py-2 font-medium text-text-secondary">Lý do</th>
            </tr>
          </thead>
          <tbody>
            {result.errors.map((error, index) => (
              <tr key={`${error.row}-${index}`} className="border-b border-border-default last:border-0">
                <td className="px-3 py-2 text-text-secondary">{error.row}</td>
                <td className="px-3 py-2 text-text-secondary">{error.studentCode || '—'}</td>
                <td className="px-3 py-2 text-danger">{error.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
