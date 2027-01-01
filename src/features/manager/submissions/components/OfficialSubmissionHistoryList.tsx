import { FiCalendar, FiClock, FiUser } from 'react-icons/fi'
import { cn } from '@/utils/cn'
import { formatDate } from '@/utils/format'
import type { OfficialSubmissionHistory } from '../types/official_submission'
import {
  EVALUATION_TYPE_CLASS,
  EVALUATION_TYPE_LABEL,
  HISTORY_STATUS_CLASS,
  HISTORY_STATUS_LABEL,
} from '../const/official_submission.const'

interface OfficialSubmissionHistoryListProps {
  histories: OfficialSubmissionHistory[]
  /** historyId của lần chấm chính thức -> được làm nổi bật */
  officialHistoryId: string
  /** Lần chấm đang xem chi tiết */
  selectedHistoryId: string
  onSelect: (historyId: string) => void
}

/** Lịch sử các lần chấm của bài thi, sắp xếp theo vòng chấm. Bấm 1 lần chấm để xem chi tiết điểm. */
export default function OfficialSubmissionHistoryList({
  histories,
  officialHistoryId,
  selectedHistoryId,
  onSelect,
}: OfficialSubmissionHistoryListProps) {
  const sortedHistories = [...histories].sort((a, b) => a.gradingRound - b.gradingRound)

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-text-primary">Lịch sử chấm</h3>
        <span className="rounded-full bg-brand-orange/10 px-2.5 py-1 text-xs font-semibold text-brand-orange">
          {histories.length} lần chấm
        </span>
      </div>

      {sortedHistories.length > 0 ? (
        <ol className="space-y-2">
          {sortedHistories.map((history) => {
            const isOfficial = history.historyId === officialHistoryId
            const isSelected = history.historyId === selectedHistoryId

            return (
              <li key={history.historyId}>
                <button
                  type="button"
                  onClick={() => onSelect(history.historyId)}
                  aria-pressed={isSelected}
                  title="Xem chi tiết điểm của lần chấm này"
                  className={cn(
                    'flex w-full flex-col gap-3 rounded-lg border bg-bg-primary p-3 text-left transition-colors sm:flex-row sm:items-center sm:justify-between',
                    isOfficial ? 'border-success/40 bg-success/5' : 'border-border-default',
                    isSelected
                      ? 'ring-2 ring-brand-orange/40 border-brand-orange'
                      : 'hover:border-brand-orange/50 hover:bg-bg-muted/30',
                  )}
                >
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {/* <span className="rounded-md bg-bg-muted px-2 py-0.5 text-xs font-semibold text-text-secondary">
                      Vòng {history.gradingRound}
                    </span> */}
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-xs font-medium',
                        EVALUATION_TYPE_CLASS[history.evaluationType] ?? 'bg-bg-muted text-text-secondary',
                      )}
                    >
                      {EVALUATION_TYPE_LABEL[history.evaluationType] ?? history.evaluationTypeName}
                    </span>
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-xs font-medium',
                        HISTORY_STATUS_CLASS[history.status] ?? 'bg-bg-muted text-text-secondary',
                      )}
                    >
                      {HISTORY_STATUS_LABEL[history.status] ?? history.statusName}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-secondary">
                    <span className="flex items-center gap-1.5">
                      <FiUser className="h-3.5 w-3.5 text-text-muted" />
                      {history.createdBy || '—'}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiCalendar className="h-3.5 w-3.5 text-text-muted" />
                      {formatDate(history.createdAt)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiClock className="h-3.5 w-3.5 text-text-muted" />
                      {new Date(history.createdAt).toLocaleTimeString('vi-VN', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <p className="text-xs text-text-muted">Tổng điểm</p>
                  <p
                    className={cn(
                      'text-lg font-bold',
                      isOfficial ? 'text-success' : 'text-text-primary',
                    )}
                  >
                    {history.totalScore}
                  </p>
                </div>
                </button>
              </li>
            )
          })}
        </ol>
      ) : (
        <p className="rounded-lg border border-dashed border-border-strong py-6 text-center text-sm text-text-muted">
          Chưa có lịch sử chấm.
        </p>
      )}
    </section>
  )
}
