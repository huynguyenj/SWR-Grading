import type { IconType } from 'react-icons'
import { cn } from '@/utils/cn'
import type { ExamSessionSubmissionStudentType } from '../types/exam_session'

interface ExamSessionSubmissionStudentTableProps {
  title: string
  icon: IconType
  students: ExamSessionSubmissionStudentType[]
  emptyText: string
  /** Màu tiêu đề + badge đếm */
  tone: 'success' | 'danger'
}

const toneClass: Record<ExamSessionSubmissionStudentTableProps['tone'], { icon: string; badge: string }> = {
  success: { icon: 'text-success', badge: 'bg-success/10 text-success' },
  danger: { icon: 'text-danger', badge: 'bg-danger/10 text-danger' },
}

/** Bảng sinh viên dùng cho "Bài nộp" và "Bài nộp còn thiếu" */
export default function ExamSessionSubmissionStudentTable({
  title,
  icon: Icon,
  students,
  emptyText,
  tone,
}: ExamSessionSubmissionStudentTableProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Icon className={cn('h-4 w-4', toneClass[tone].icon)} />
          <h4 className="text-sm font-semibold text-text-primary">{title}</h4>
        </div>
        <span className={cn('rounded-full px-2.5 py-1 text-xs font-medium', toneClass[tone].badge)}>
          {students.length} sinh viên
        </span>
      </div>

      <div className="max-h-64 overflow-auto rounded-lg border border-border-default">
        <table className="w-full min-w-[600px] text-sm">
          <thead className="sticky top-0">
            <tr className="border-b border-border-default bg-bg-muted text-left">
              <th className="px-4 py-3 font-medium text-text-secondary">STT</th>
              <th className="px-4 py-3 font-medium text-text-secondary">Mã sinh viên</th>
              <th className="px-4 py-3 font-medium text-text-secondary">Họ và tên</th>
              <th className="px-4 py-3 font-medium text-text-secondary">Email</th>
            </tr>
          </thead>

          <tbody>
            {students.length ? (
              students.map((student, index) => (
                <tr
                  key={student.studentId}
                  className="border-b border-border-default last:border-0 hover:bg-bg-muted/30"
                >
                  <td className="px-4 py-3 text-text-muted">{index + 1}</td>
                  <td className="px-4 py-3 font-medium text-text-primary">{student.studentCode}</td>
                  <td className="px-4 py-3 text-text-primary">{student.fullName}</td>
                  <td className="px-4 py-3 text-text-secondary">{student.email}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-sm text-text-muted">
                  {emptyText}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
