import { FiAlertCircle, FiCheckCircle, FiInbox } from 'react-icons/fi'
import Loading_Circle from '@/components/ui/loading_circle'
import type { ExamSessionSubmissionStatusType } from '../types/exam_session'
import ExamSessionSubmissionStudentTable from './ExamSessionSubmissionStudentTable'

interface ExamSessionSubmissionSectionProps {
  submissionStatus?: ExamSessionSubmissionStatusType
  loading: boolean
}

/** Thống kê nộp bài của đợt thi: bảng đã nộp + bảng còn thiếu */
export default function ExamSessionSubmissionSection({
  submissionStatus,
  loading,
}: ExamSessionSubmissionSectionProps) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <FiInbox className="h-5 w-5 text-brand-orange" />
          <h3 className="font-semibold text-text-primary">Tình trạng nộp bài</h3>
        </div>

        {submissionStatus && (
          <span className="text-xs text-text-secondary">
            Đã nộp{' '}
            <span className="font-semibold text-text-primary">
              {submissionStatus.submittedCount}/{submissionStatus.totalStudents}
            </span>
          </span>
        )}
      </div>

      {loading ? (
        <Loading_Circle />
      ) : !submissionStatus ? (
        <p className="rounded-lg border border-dashed border-border-default py-8 text-center text-sm text-text-muted">
          Không tải được thông tin nộp bài.
        </p>
      ) : (
        <div className="space-y-4">
          <ExamSessionSubmissionStudentTable
            title="Bài nộp"
            icon={FiCheckCircle}
            tone="success"
            students={submissionStatus.submittedStudents}
            emptyText="Chưa có sinh viên nào nộp bài."
          />
          <ExamSessionSubmissionStudentTable
            title="Bài nộp còn thiếu"
            icon={FiAlertCircle}
            tone="danger"
            students={submissionStatus.missingStudents}
            emptyText="Tất cả sinh viên đã nộp bài."
          />
        </div>
      )}
    </section>
  )
}
