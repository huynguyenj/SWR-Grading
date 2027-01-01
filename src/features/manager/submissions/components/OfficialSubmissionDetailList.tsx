import { FiFileText, FiMessageSquare } from 'react-icons/fi'
import type { OfficialSubmissionDetail } from '../types/official_submission'

interface OfficialSubmissionDetailListProps {
  details: OfficialSubmissionDetail[]
  /** Mô tả lần chấm đang xem, VD "AI · Le Minh Dang · Chính thức" */
  subtitle?: string
}

/** Chi tiết điểm từng câu của 1 lần chấm */
export default function OfficialSubmissionDetailList({ details, subtitle }: OfficialSubmissionDetailListProps) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-text-primary">Chi tiết điểm từng câu</h3>
          {subtitle && <p className="mt-0.5 truncate text-xs text-text-secondary">{subtitle}</p>}
        </div>

        <span className="rounded-full bg-brand-orange/10 px-2.5 py-1 text-xs font-semibold text-brand-orange">
          {details.length} câu hỏi
        </span>
      </div>

      {details.length > 0 ? (
        <div className="space-y-3">
          {details.map((detail, index) => {
            const percentage = detail.maxScore > 0 ? (detail.score / detail.maxScore) * 100 : 0

            return (
              <div
                key={detail.detailId}
                className="space-y-4 rounded-lg border border-border-default bg-bg-primary p-4"
              >
                {/* Question title */}
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-text-muted">Câu {index + 1}</p>
                    <h4 className="mt-1 font-medium text-text-primary">{detail.questionTitle}</h4>
                  </div>

                  <div className="shrink-0 rounded-lg bg-bg-muted/50 px-3 py-2 text-center">
                    <p className="text-xs text-text-muted">Điểm đạt</p>
                    <p className="font-semibold text-brand-orange">
                      {detail.score} / {detail.maxScore}
                    </p>
                  </div>
                </div>

                {/* Score progress */}
                <div className="space-y-2">
                  <div className="h-2 overflow-hidden rounded-full bg-bg-muted">
                    <div
                      className="h-full rounded-full bg-brand-orange transition-all"
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>

                  <div className="flex justify-between text-xs text-text-muted">
                    <span>Đạt {percentage.toFixed(1)}%</span>
                    <span>Tối đa {detail.maxScore} điểm</span>
                  </div>
                </div>

                {/* Comment */}
                <div className="border-t border-border-default pt-3">
                  <div className="flex items-start gap-2">
                    <FiMessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-text-muted" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-text-secondary">Nhận xét</p>
                      <p className="mt-1 whitespace-pre-line text-sm text-text-secondary">
                        {detail.comment?.trim() || 'Không có nhận xét.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-border-strong py-10 text-center">
          <FiFileText className="mx-auto h-8 w-8 text-text-muted" />
          <p className="mt-2 text-sm font-medium text-text-secondary">Không có chi tiết chấm điểm</p>
        </div>
      )}
    </section>
  )
}
