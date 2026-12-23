import { useEffect } from 'react'
import { FiFileText } from 'react-icons/fi'
import Modal from '@/components/ui/modal'
import Button from '@/components/ui/button'
import TextArea from '@/components/ui/textarea'
import SingleFileUploadField from '@/components/ui/SingleFileUpload'
import useUpdateFailingRubric from '../hooks/useUpdateFailingRubric'
import type { FailingRubricFormType } from '../hooks/useCreateFailingRubric'
import type { FailingRubricType } from '../types/failing_rubric.type'

interface UpdateFailingRubricModalProps {
  open: boolean
  onClose: () => void
  onRefresh: () => void
  failingRubric?: FailingRubricType
}

export default function UpdateFailingRubricModal({
  open,
  onClose,
  onRefresh,
  failingRubric,
}: UpdateFailingRubricModalProps) {
  const { register, handleSubmit, watch, reset, errors, loading, onSubmit, setFile } =
    useUpdateFailingRubric({ onRefresh, failingRubricId: failingRubric?.failingRubricId })

  // Nạp mô tả hiện tại mỗi lần mở modal, file mới phải chọn lại
  useEffect(() => {
    if (!open || !failingRubric) return
    reset({ fileDescription: failingRubric.fileDescription ?? '' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, failingRubric])

  if (!open) return null

  const selectedFile = watch('File')

  const handleClose = () => {
    if (loading) return
    onClose()
  }

  async function handleFormSubmit(data: FailingRubricFormType) {
    const success = await onSubmit(data)
    if (success) onClose()
  }

  return (
    <Modal open={open} onClose={handleClose} title="Cập nhật file tiêu chí" maxWidth="lg">
      <form onSubmit={handleSubmit(handleFormSubmit)} className="px-5 py-4 space-y-4">
        {/* File hiện tại */}
        <div className="rounded-lg border border-border-default bg-bg-muted/40 p-3">
          <p className="text-xs text-text-muted">File hiện tại</p>
          <div className="mt-1 flex items-center gap-1.5">
            <FiFileText className="w-4 h-4 shrink-0 text-text-muted" />
            <p className="truncate font-medium text-text-primary">{failingRubric?.fileName}</p>
          </div>
          <p className="mt-1 text-xs text-text-secondary">
            Phiên bản v{failingRubric?.version} · {failingRubric?.criteriaCount} tiêu chí
          </p>
        </div>

        <SingleFileUploadField
          label="File tiêu chí mới (.xlsx, .xls)"
          file={selectedFile}
          onChange={setFile}
          accept=".xlsx,.xls"
          error={errors.File?.message}
        />

        <div>
          <label className="block text-sm font-medium text-text-primary mb-1.5">
            Mô tả
          </label>
          <TextArea
            {...register('fileDescription')}
            rows={3}
            placeholder="VD: Tiêu chí đánh trượt cấp câu hỏi"
          />
          {errors.fileDescription && (
            <p className="mt-1 text-xs text-danger">{errors.fileDescription.message}</p>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <Button type="button" variant="basic" onClick={handleClose} disabled={loading}>
            Hủy
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? 'Đang cập nhật...' : 'Cập nhật'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
