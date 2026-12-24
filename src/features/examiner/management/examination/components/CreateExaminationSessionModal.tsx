import { useState, type FormEvent } from 'react'

import Modal from '@/components/ui/modal'
import Button from '@/components/ui/button'
import useGetExaminationDetail from '@/features/admin/management/examination/hooks/useGetExaminationDetail'
import type { CreateExamSessionType } from '@/features/examiner/management/examination/hooks/useCreaetExamSession'
import useCreateExamSession from '@/features/examiner/management/examination/hooks/useCreaetExamSession'
import ExaminationSelect from '@/features/manager/dashboard/components/ExaminationSelect'
import ExaminationDetailPanel from '@/features/manager/failing_rubric/components/ExaminationDetailPanel'
import ExamSessionPaperSetSelect from './ExamSessionPaperSetSelect'
import ExamSessionStudentFileField from './ExamSessionStudentFileField'

interface CreateExamSessionModalProps {
  onClose: () => void
  onCreated: () => void
}

export default function CreateExaminationSessionModal({
  onClose,
  onCreated,
}: CreateExamSessionModalProps) {
  const [examinationId, setExaminationId] = useState('')
  const [examinationError, setExaminationError] = useState('')
  // Đổi key để reset nhãn nội bộ của ExaminationSelect
  const [selectKey, setSelectKey] = useState(0)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    setFile,
    errors,
    loading,
    onSubmit,
  } = useCreateExamSession({
    examinationId,
    onRefresh: onCreated,
  })

  // Gọi detail 1 lần, dùng cho cả khối thông tin kỳ thi lẫn ô chọn đề thi
  // (hook tự bỏ qua khi examinationId rỗng)
  const { examinationDetail, loading: detailLoading } = useGetExaminationDetail({
    examinationId,
  })

  const selectedFile = watch('File')

  const handleSelectExamination = (id: string) => {
    // ExaminationSelect có lựa chọn "Tất cả kì thi", không hợp lệ khi tạo đợt thi
    if (id === 'all') {
      setExaminationId('')
      setSelectKey((key) => key + 1)
      setExaminationError('Vui lòng chọn một kỳ thi cụ thể')
      setValue('PaperSetId', '')
      return
    }

    setExaminationId(id)
    setExaminationError('')
    // Đổi kỳ thi => danh sách đề thi thay đổi, bỏ đề đã chọn trước đó
    setValue('PaperSetId', '')
  }

  const handleCreate = async (values: CreateExamSessionType) => {
    const success = await onSubmit(values)

    if (success) {
      onClose()
    }
  }

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (!examinationId) {
      event.preventDefault()
      setExaminationError('Vui lòng chọn kỳ thi')
      return
    }

    return handleSubmit(handleCreate)(event)
  }

  return (
    <Modal
      open={true}
      onClose={onClose}
      title="Tạo đợt thi"
      maxWidth="2xl"
    >
      <form
        onSubmit={handleFormSubmit}
        className="space-y-5 px-5 py-5"
      >
        {/* Examination select */}
        <div className="[&>div]:w-full">
          <ExaminationSelect
            key={selectKey}
            value={examinationId}
            onChange={handleSelectExamination}
          />

          {examinationError && (
            <p className="mt-1 text-xs text-danger">{examinationError}</p>
          )}
        </div>

        {/* Thông tin kỳ thi đã chọn */}
        {examinationId && (
          <ExaminationDetailPanel
            examinationDetail={examinationDetail}
            loading={detailLoading}
          />
        )}

        {/* Examination code */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-text-primary">
            Mã đợt thi <span className="text-danger">*</span>
          </label>

          <input
            type="text"
            {...register('ExaminationCode')}
            placeholder="Nhập mã đợt thi"
            className="w-full rounded-md border border-border-default bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none focus:border-brand-orange"
          />

          {errors.ExaminationCode && (
            <p className="mt-1 text-xs text-danger">
              {errors.ExaminationCode.message}
            </p>
          )}
        </div>

        {/* Date and time */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-text-primary">
              Ngày thi
            </label>

            <input
              type="date"
              {...register('StartDate')}
              className="w-full rounded-md border border-border-default bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none focus:border-brand-orange"
            />

            {errors.StartDate && (
              <p className="mt-1 text-xs text-danger">
                {errors.StartDate.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-text-primary">
              Giờ thi
            </label>

            <input
              type="time"
              {...register('StartTime')}
              className="w-full rounded-md border border-border-default bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none focus:border-brand-orange"
            />

            {errors.StartTime && (
              <p className="mt-1 text-xs text-danger">
                {errors.StartTime.message}
              </p>
            )}
          </div>
        </div>

        {/* Paper set */}
        {examinationId && (
          <ExamSessionPaperSetSelect
            paperSets={examinationDetail?.paperSets ?? []}
            loading={detailLoading}
            register={register}
            error={errors.PaperSetId?.message}
          />
        )}

        {/* File upload + xem trước Excel */}
        <ExamSessionStudentFileField
          selectedFile={selectedFile}
          onFileChange={setFile}
          error={errors.File?.message}
        />

        {/* Actions */}
        <div className="flex justify-end gap-2 border-t border-border-default pt-4">
          <Button
            type="button"
            variant="basic"
            onClick={onClose}
            disabled={loading}
          >
            Hủy
          </Button>

          <Button
            type="submit"
            disabled={loading}
          >
            {loading ? 'Đang tạo...' : 'Tạo đợt thi'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
