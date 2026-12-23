import { FiEdit2 } from 'react-icons/fi'
import Button from '@/components/ui/button'
import Input from '@/components/ui/input'
import TextArea from '@/components/ui/textarea'
import useUpdateFailingCriteria, { type UpdateFailingCriteriaType } from '../hooks/useUpdateFailingCriteria'
import type { FailingCriteriaType } from '../types/failing_rubric.type'

interface FailingCriteriaItemProps {
  criteria: FailingCriteriaType
  isEditing: boolean
  /** Khoá nút sửa khi đang sửa một tiêu chí khác */
  editDisabled: boolean
  onEdit: () => void
  onCancel: () => void
  onRefresh: () => void
}

export default function FailingCriteriaItem({
  criteria,
  isEditing,
  editDisabled,
  onEdit,
  onCancel,
  onRefresh,
}: FailingCriteriaItemProps) {
  const { register, handleSubmit, reset, errors, loading, onSubmit } = useUpdateFailingCriteria({
    failingCriteriaId: criteria.failingCriteriaId,
    onRefresh,
  })

  // Chỉ khi bấm "Sửa" mới nạp giá trị hiện tại vào form
  const handleEdit = () => {
    reset({
      code: criteria.code,
      area: criteria.area,
      failingDescription: criteria.failingDescription,
      consequence: criteria.consequence,
    })
    onEdit()
  }

  const handleFormSubmit = async (values: UpdateFailingCriteriaType) => {
    const success = await onSubmit(values)
    if (success) onCancel()
  }

  if (!isEditing) {
    return (
      <div className="rounded-lg border border-border-default bg-bg-primary p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <span className="inline-flex rounded-full bg-brand-orange/10 px-2.5 py-0.5 text-xs font-semibold text-brand-orange">
              {criteria.code}
            </span>
            <p className="text-sm font-semibold text-text-primary">{criteria.area}</p>
          </div>

          <Button
            variant="basic"
            className="shrink-0 p-1.5 text-text-muted hover:text-text-primary"
            aria-label={`Sửa tiêu chí ${criteria.code}`}
            disabled={editDisabled}
            onClick={handleEdit}
          >
            <FiEdit2 className="w-4 h-4" />
          </Button>
        </div>

        <dl className="mt-3 space-y-2 text-sm">
          <div>
            <dt className="text-xs font-medium text-text-muted">Mô tả lỗi</dt>
            <dd className="mt-0.5 whitespace-pre-wrap text-text-secondary">{criteria.failingDescription}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-text-muted">Hậu quả</dt>
            <dd className="mt-0.5 whitespace-pre-wrap text-danger">{criteria.consequence}</dd>
          </div>
        </dl>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-3 rounded-lg border border-brand-orange/40 bg-brand-orange/5 p-4"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[10rem_1fr]">
        <div>
          <label className="block text-xs font-medium text-text-primary mb-1">Mã tiêu chí</label>
          <Input {...register('code')} size="basic" error={errors.code?.message} />
        </div>
        <div>
          <label className="block text-xs font-medium text-text-primary mb-1">Lĩnh vực</label>
          <Input {...register('area')} size="basic" error={errors.area?.message} />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-text-primary mb-1">Mô tả lỗi</label>
        <TextArea {...register('failingDescription')} rows={4} />
        {errors.failingDescription && (
          <p className="mt-1 text-xs text-danger">{errors.failingDescription.message}</p>
        )}
      </div>

      <div>
        <label className="block text-xs font-medium text-text-primary mb-1">Hậu quả</label>
        <TextArea {...register('consequence')} rows={3} />
        {errors.consequence && (
          <p className="mt-1 text-xs text-danger">{errors.consequence.message}</p>
        )}
      </div>

      <div className="flex items-center justify-end gap-2">
        <Button type="button" variant="basic" onClick={onCancel} disabled={loading}>
          Hủy
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? 'Đang lưu...' : 'Lưu'}
        </Button>
      </div>
    </form>
  )
}
