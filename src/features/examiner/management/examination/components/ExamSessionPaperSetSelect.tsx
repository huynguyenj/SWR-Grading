import type { ExaminationPaperSetType } from '@/features/admin/management/examination/types/examination.type'
import type useCreateExamSession from '../hooks/useCreaetExamSession'

interface ExamSessionPaperSetSelectProps {
  paperSets: ExaminationPaperSetType[]
  loading: boolean
  register: ReturnType<typeof useCreateExamSession>['register']
  error?: string
}

/** Ô chọn bộ đề cho đợt thi — danh sách lấy từ detail của kỳ thi đã chọn */
export default function ExamSessionPaperSetSelect({
  paperSets,
  loading,
  register,
  error,
}: ExamSessionPaperSetSelectProps) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-text-primary">
        Đề thi <span className="text-danger">*</span>
      </label>

      <select
        {...register('PaperSetId')}
        disabled={loading || paperSets.length === 0}
        className="w-full rounded-md border border-border-default bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none focus:border-brand-orange disabled:cursor-not-allowed disabled:opacity-50"
      >
        <option value="">
          {loading
            ? 'Đang tải danh sách Paper Set...'
            : paperSets.length === 0
              ? 'Không có đề thi nào'
              : 'Chọn đề thi'}
        </option>

        {paperSets.map((paperSet) => (
          <option key={paperSet.paperSetId} value={paperSet.paperSetId}>
            {paperSet.paperSetCode} - {paperSet.totalQuestions} câu hỏi - {paperSet.lecturerName}
          </option>
        ))}
      </select>

      {error && <p className="mt-1 text-xs text-danger">{error}</p>}

      <p className="mt-1 text-xs text-text-muted">
        Chọn bộ đề được sử dụng cho đợt thi này.
      </p>
    </div>
  )
}
