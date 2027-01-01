import { useState } from 'react'
import { FiUser, FiAward, FiCalendar } from 'react-icons/fi'

import Modal from '@/components/ui/modal'
import Button from '@/components/ui/button'
import { cn } from '@/utils/cn'
import { formatDate } from '@/utils/format'
import type { OfficialSubmission } from '../types/official_submission'
import {
  EVALUATION_TYPE_CLASS,
  EVALUATION_TYPE_LABEL,
  HISTORY_STATUS_LABEL,
} from '../const/official_submission.const'
import OfficialSubmissionHistoryList from './OfficialSubmissionHistoryList'
import OfficialSubmissionDetailList from './OfficialSubmissionDetailList'

interface ViewOfficialSubmissionModalProps {
  submission: OfficialSubmission | null
  onClose: () => void
}

function InfoItem({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <p className="text-xs text-text-muted">{label}</p>
      <p className="mt-1 text-sm font-medium text-text-primary">{value || '—'}</p>
    </div>
  )
}

export default function ViewOfficialSubmissionModal({
  submission,
  onClose,
}: ViewOfficialSubmissionModalProps) {
  const histories = submission?.histories ?? []

  // Lần chấm chính thức (để biết chấm bằng AI hay giảng viên)
  const officialHistory = histories.find((history) => history.historyId === submission?.historyId)

  // Lần chấm đang xem chi tiết — mặc định là lần chính thức
  const [selectedHistoryId, setSelectedHistoryId] = useState<string | null>(null)
  const selectedHistory =
    histories.find((history) => history.historyId === selectedHistoryId) ?? officialHistory

  // Lần chấm chưa có details (data cũ) -> dùng details chính thức của bài
  const selectedDetails = selectedHistory?.details ?? submission?.details ?? []
  const selectedSubtitle = selectedHistory
    ? [
        EVALUATION_TYPE_LABEL[selectedHistory.evaluationType] ?? selectedHistory.evaluationTypeName,
        selectedHistory.createdBy,
        HISTORY_STATUS_LABEL[selectedHistory.status] ?? selectedHistory.statusName,
      ]
        .filter(Boolean)
        .join(' · ')
    : undefined

  const handleClose = () => {
    setSelectedHistoryId(null)
    onClose()
  }

  return (
    <Modal
      open={submission !== null}
      onClose={handleClose}
      title="Chi tiết bài thi chính thức"
      maxWidth="xl"
    >
      {submission && (
        <div className="max-h-[75vh] space-y-5 overflow-y-auto px-5 py-4">
          {/* ===== Thông tin sinh viên ===== */}
          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-text-primary">Thông tin sinh viên</h3>

            <div className="flex items-center gap-3 rounded-lg border border-border-default bg-bg-surface p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-orange/10 text-brand-orange">
                <FiUser className="h-5 w-5" />
              </div>

              <div className="min-w-0">
                <p className="font-medium text-text-primary">{submission.studentName}</p>
                <p className="text-sm text-text-secondary">{submission.studentCode}</p>
              </div>
            </div>
          </section>

          {/* ===== Thông tin đợt thi ===== */}
          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-text-primary">Thông tin đợt thi</h3>

            <div className="grid grid-cols-1 gap-3 rounded-lg bg-bg-muted/50 p-4 sm:grid-cols-2">
              <InfoItem label="Tên kỳ thi" value={submission.examinationName} />
              <InfoItem label="Mã đợt thi" value={submission.examinationCode} />
              <InfoItem label="Bộ đề thi" value={submission.paperSetCode} />
              <InfoItem
                label="Học kỳ"
                value={`${submission.semesterName} (${submission.semesterCode})`}
              />
            </div>
          </section>

          {/* ===== Điểm chính thức ===== */}
          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-text-primary">Kết quả chấm chính thức</h3>

            <div className="rounded-lg border border-border-default bg-bg-primary p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange">
                    <FiAward className="h-6 w-6" />
                  </div>

                  <div>
                    <p className="text-sm text-text-secondary">Điểm chính thức</p>
                    <p className="text-3xl font-bold text-brand-orange">{submission.officialScore}</p>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div>
                    <p className="text-xs text-text-muted">Người chấm</p>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-medium text-text-primary">{submission.gradedBy || '—'}</p>
                      {officialHistory && (
                        <span
                          className={cn(
                            'rounded-full px-2 py-0.5 text-xs font-medium',
                            EVALUATION_TYPE_CLASS[officialHistory.evaluationType],
                          )}
                        >
                          {EVALUATION_TYPE_LABEL[officialHistory.evaluationType] ??
                            officialHistory.evaluationTypeName}
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-text-muted">Thời gian chấm</p>
                    <p className="flex items-center gap-2 text-text-secondary">
                      <FiCalendar className="h-3.5 w-3.5" />
                      {formatDate(submission.gradedAt)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===== Lịch sử chấm ===== */}
          <OfficialSubmissionHistoryList
            histories={histories}
            officialHistoryId={submission.historyId}
            selectedHistoryId={selectedHistory?.historyId ?? submission.historyId}
            onSelect={setSelectedHistoryId}
          />

          {/* ===== Chi tiết điểm từng câu của lần chấm đang chọn ===== */}
          <OfficialSubmissionDetailList details={selectedDetails} subtitle={selectedSubtitle} />

          {/* ===== Footer ===== */}
          <div className="flex justify-end border-t border-border-default pt-4">
            <Button variant="basic" onClick={handleClose}>
              Đóng
            </Button>
          </div>
        </div>
      )}
    </Modal>
  )
}
