import Modal from '@/components/ui/modal'
import Button from '@/components/ui/button'
import TextArea from '@/components/ui/textarea'
import SingleFileUploadField from '@/components/ui/SingleFileUpload'
import ExcelPreview from '@/components/ui/ExcelPreview'
import useCreateFailingRubric from '../hooks/useCreateFailingRubric'
import type { FailingRubricFormType } from '../hooks/useCreateFailingRubric'

interface CreateFailingRubricModalProps {
  open: boolean
  onClose: () => void
  onRefresh: () => void
}

export default function CreateFailingRubricModal({
  open,
  onClose,
  onRefresh,
}: CreateFailingRubricModalProps) {
  const { register, handleSubmit, watch, reset, errors, loading, onSubmit, setFile } =
    useCreateFailingRubric({ onRefresh })

  if (!open) return null

  const selectedFile = watch('File')

  const handleClose = () => {
    if (loading) return
    reset()
    onClose()
  }

  async function handleFormSubmit(data: FailingRubricFormType) {
    const success = await onSubmit(data)
    if (success) {
      reset()
      onClose()
    }
  }

  return (
    <Modal open={open} onClose={handleClose} title="Tải lên file tiêu chí" maxWidth="2xl">
      <form onSubmit={handleSubmit(handleFormSubmit)} className="px-5 py-4 space-y-4">
        <SingleFileUploadField
          label="File tiêu chí (.xlsx, .xls)"
          file={selectedFile}
          onChange={setFile}
          accept=".xlsx,.xls"
          error={errors.File?.message}
        />

        {/* Chỉ xem trước khi file hợp lệ (đúng đuôi Excel, không quá dung lượng) */}
        {selectedFile && !errors.File && <ExcelPreview file={selectedFile} />}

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
            {loading ? 'Đang tải lên...' : 'Tải lên'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
