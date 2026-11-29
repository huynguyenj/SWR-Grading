import type { ExamSessionStatusType } from "@/features/manager/examination_session/types/exam_session_type"

const SESSION_STATUS_LABEL: Record<number, string> = {
  0: 'Cấu hình',
  1: 'Hoàn thành',
  2: 'Kết thúc',
  3: 'Đã hủy',
}

const getSessionStatusClassName = (status: number): string => {
  switch (status) {
    case 0:
      return 'bg-bg-muted text-text-secondary'
    case 1:
      return 'bg-green-100 text-green-700'
    case 2:
      return 'bg-orange-100 text-orange-700'
    case 3:
      return 'bg-red-100 text-red-700'
    default:
      return 'bg-bg-muted text-text-secondary'
  }
}

type ExaminationSessionStatusBadgeType = {
   sessionStatus: ExamSessionStatusType
}

export default function ExaminationSessionStatusBadge({ sessionStatus }: ExaminationSessionStatusBadgeType) {
  return (
      <span
        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getSessionStatusClassName(sessionStatus)}`}
      >
       {SESSION_STATUS_LABEL[sessionStatus] ?? 'Không xác định'}
      </span>
  )
}
