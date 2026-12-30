import { FiAlertTriangle } from 'react-icons/fi'
import Modal from '@/components/ui/modal'
import Button from '@/components/ui/button'

interface ConfirmAiGradeAssignedModalProps {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  loading: boolean
}

/** Xác nhận trước khi AI chấm lại toàn bộ bài được phân công */
export default function ConfirmAiGradeAssignedModal({
  open,
  onClose,
  onConfirm,
  loading,
}: ConfirmAiGradeAssignedModalProps) {
  if (!open) return null

  return (
    <Modal open={open} onClose={loading ? () => {} : onClose} title="AI chấm lại tất cả" maxWidth="md">
      <div className="px-5 py-4">
        <div className="flex items-start gap-3 rounded-lg border border-warning/30 bg-warning/5 p-3">
          <FiAlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
          <p className="text-sm text-text-secondary">
            AI sẽ chấm lại <span className="font-medium text-text-primary">toàn bộ bài được phân công</span> cho
            bạn. Bạn có chắc muốn tiếp tục?
          </p>
        </div>
      </div>

      <div className="flex justify-end gap-2 border-t border-border-default px-5 py-4">
        <Button variant="basic" onClick={onClose} disabled={loading}>
          Hủy
        </Button>
        <Button onClick={onConfirm} disabled={loading}>
          {loading ? 'Đang chấm...' : 'Chấm lại'}
        </Button>
      </div>
    </Modal>
  )
}
