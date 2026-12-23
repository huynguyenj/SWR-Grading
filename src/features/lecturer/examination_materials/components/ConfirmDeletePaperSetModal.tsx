
import Modal from '@/components/ui/modal'
import Button from '@/components/ui/button'
import type { PaperSetType } from '../types/exam_material.type'
import useDeletePaperSet from '../hooks/useDeletePaperSet'
import { FiAlertTriangle } from 'react-icons/fi'

interface ConfirmDeletePaperSetModalProps {
  onClose: () => void
  onRefresh: () => void
  /** Chỉ cần id + code => nhận được cả PaperSetType lẫn bộ đề trong detail kỳ thi */
  paperSet: Pick<PaperSetType, 'paperSetId' | 'paperSetCode'> | null
}

export default function ConfirmDeletePaperSetModal({
  onClose,
  onRefresh,
  paperSet,
}: ConfirmDeletePaperSetModalProps) {
  const { onDelete, loading } = useDeletePaperSet({
    onRefresh,
    selectedPaperSetId: paperSet?.paperSetId,
  })

  if (!paperSet) return null

  const handleDelete = async () => {
    await onDelete()
    onClose()
  }

  return (
    <Modal open={paperSet !== null} onClose={onClose} title="Xác nhận">
      <div className="px-2 py-3">
        <div className="flex items-start gap-3 rounded-lg border border-danger/20 bg-danger/5 p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-danger/10 text-danger">
            <FiAlertTriangle size={20} />
          </div>

          <div>
            <p className="text-sm font-semibold text-text-primary">
              Bạn có chắc chắn muốn xóa bộ đề này?
            </p>

            <p className="mt-1 text-sm text-text-secondary">
              Hành động này sẽ xóa bộ đề vĩnh viễn.
            </p>
          </div>
        </div>

        <div className="space-y-4 px-5 py-4">
          <p className="text-sm text-text-primary">
            Bạn có chắc muốn xóa bộ đề{' '}
            <span className="font-semibold">{paperSet.paperSetCode}</span>
            {' '}không?
          </p>

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="basic"
              onClick={onClose}
              disabled={loading}
            >
              Hủy
            </Button>

            <Button
              type="button"
              variant="danger"
              onClick={handleDelete}
              disabled={loading}
            >
              {loading ? 'Đang xóa...' : 'Đồng ý'}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  )
}
