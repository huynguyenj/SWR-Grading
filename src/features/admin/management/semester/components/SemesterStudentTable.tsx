import Loading_Circle from '@/components/ui/loading_circle'
import type { SemesterStudentType } from '../types/semester'

interface SemesterStudentTableProps {
  students?: SemesterStudentType[]
  loading: boolean
  /** STT bắt đầu từ (page - 1) * pageSize + 1 */
  startIndex: number
}

export default function SemesterStudentTable({ students, loading, startIndex }: SemesterStudentTableProps) {
  if (loading) return <Loading_Circle />

  if (!students?.length) {
    return (
      <div className="rounded-lg border border-border-default bg-bg-primary py-12 text-center">
        <p className="text-sm text-text-muted">Không có sinh viên nào.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-border-default bg-bg-primary">
      <table className="w-full min-w-[600px] text-sm">
        <thead>
          <tr className="border-b border-border-default bg-bg-muted/50 text-left">
            <th className="px-4 py-3 font-medium text-text-secondary">STT</th>
            <th className="px-4 py-3 font-medium text-text-secondary">Mã sinh viên</th>
            <th className="px-4 py-3 font-medium text-text-secondary">Họ và tên</th>
            <th className="px-4 py-3 font-medium text-text-secondary">Giảng viên</th>
            <th className="px-4 py-3 font-medium text-text-secondary">Mã giảng viên</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr
              key={student.studentId}
              className="border-b border-border-default last:border-0 hover:bg-bg-muted/30"
            >
              <td className="px-4 py-3 text-text-muted">{startIndex + index}</td>
              <td className="px-4 py-3 font-medium text-text-primary">{student.studentCode}</td>
              <td className="px-4 py-3 text-text-primary">{student.fullName}</td>
              <td className="px-4 py-3 text-text-secondary">{student.lecturerName || '—'}</td>
              <td className="px-4 py-3 text-text-secondary">{student.lecturerCode || '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
