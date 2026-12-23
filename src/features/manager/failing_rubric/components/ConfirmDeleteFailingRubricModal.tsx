import { FiAlertTriangle } from 'react-icons/fi'
import Modal from '@/components/ui/modal'
import Button from '@/components/ui/button'
import useDeleteFailingRubric from '../hooks/useDeleteFailingRubric'
import type { FailingRubricType } from '../types/failing_rubric.type'

interface ConfirmDeleteFailingRubricModalProps {
  open: boolean
  onClose: () => void
  onRefresh: () => void
  failingRubric?: FailingRubricType
}

export default function ConfirmDeleteFailingRubricModal({
  open,
  onClose,
  onRefresh,
  failingRubric,
}: ConfirmDeleteFailingRubricModalProps) {
  const { onDelete, loading } = useDeleteFailingRubric({
    onRefresh,
    selectedFailingRubricId: failingRubric?.failingRubricId,
  })

  if (!open) return null

  const handleDelete = async () => {
    const success = await onDelete()
    if (success) onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Xác nhận xóa">
      <div className="px-5 py-4 space-y-4">
        <div className="flex items-start gap-3 rounded-lg border border-danger/20 bg-danger/5 p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-danger/10 text-danger">
            <FiAlertTriangle size={20} />
          </div>
          <div>
            <p className="text-sm font-semibold text-text-primary">
              Bạn có chắc chắn muốn xóa file tiêu chí này?
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              <span className="font-medium text-text-primary">{failingRubric?.fileName}</span>
              {' '}(v{failingRubric?.version}) sẽ bị xóa vĩnh viễn.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <Button type="button" variant="basic" onClick={onClose} disabled={loading}>
            Hủy
          </Button>
          <Button type="button" variant="danger" onClick={handleDelete} disabled={loading}>
            {loading ? 'Đang xóa...' : 'Đồng ý'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
