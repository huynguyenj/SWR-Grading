import Loading_Circle from '@/components/ui/loading_circle'
import {
  EXAMINATION_KIND_LABEL,
  EXAMINATION_STATUS_LABEL,
  type ExaminationDetailType,
} from '@/features/admin/management/examination/types/examination.type'
import { formatDate } from '@/utils/format'

interface ExaminationDetailPanelProps {
  examinationDetail?: ExaminationDetailType
  loading: boolean
}

export default function ExaminationDetailPanel({ examinationDetail, loading }: ExaminationDetailPanelProps) {
  if (loading) {
    return <Loading_Circle />
  }

  if (!examinationDetail) {
    return (
      <div className="rounded-lg border border-border-default py-10 text-center">
        <p className="text-sm text-text-muted">Không tải được thông tin kỳ thi.</p>
      </div>
    )
  }

  const paperSets = examinationDetail.paperSets ?? []

  const fields: { label: string; value: string }[] = [
    { label: 'Mã kỳ thi', value: examinationDetail.examinationCode || '—' },
    { label: 'Tên kỳ thi', value: examinationDetail.name },
    { label: 'Loại kỳ thi', value: EXAMINATION_KIND_LABEL[examinationDetail.examinationType] ?? '—' },
    { label: 'Trạng thái', value: EXAMINATION_STATUS_LABEL[examinationDetail.status] ?? '—' },
    {
      label: 'Thời gian',
      value: `${formatDate(examinationDetail.startDate)} – ${formatDate(examinationDetail.endDate)}`,
    },
    {
      label: 'Given file',
      value: examinationDetail.givenFileName
        ? `${examinationDetail.givenFileName}${examinationDetail.givenFileVersion ? ` (v${examinationDetail.givenFileVersion})` : ''}`
        : 'Chưa có',
    },
    {
      label: 'Khoá given file',
      value: examinationDetail.givenFileLocksOn ? formatDate(examinationDetail.givenFileLocksOn) : '—',
    },
  ]

  return (
    <div className="space-y-3 rounded-lg border border-border-default bg-bg-muted/40 p-4">
      <dl className="grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.label}>
            <dt className="text-xs font-medium text-text-muted">{field.label}</dt>
            <dd className="mt-0.5 text-text-primary">{field.value}</dd>
          </div>
        ))}
      </dl>

      {examinationDetail.note && (
        <div className="text-sm">
          <p className="text-xs font-medium text-text-muted">Ghi chú</p>
          <p className="mt-0.5 whitespace-pre-wrap text-text-secondary">{examinationDetail.note}</p>
        </div>
      )}

      <div className="text-sm">
        <p className="text-xs font-medium text-text-muted">Bộ đề ({paperSets.length})</p>
        {paperSets.length === 0 ? (
          <p className="mt-0.5 text-text-secondary">Chưa có bộ đề.</p>
        ) : (
          <ul className="mt-1 space-y-1">
            {paperSets.map((paperSet) => (
              <li key={paperSet.paperSetId} className="text-text-secondary">
                <span className="font-medium text-text-primary">{paperSet.paperSetCode}</span>
                {` · ${paperSet.totalQuestions} câu hỏi · ${paperSet.lecturerName || '—'}`}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
