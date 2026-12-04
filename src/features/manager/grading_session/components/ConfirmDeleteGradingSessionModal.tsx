
import { FiAlertTriangle, FiTrash2 } from 'react-icons/fi'

import Modal from '@/components/ui/modal'
import Button from '@/components/ui/button'

import type { GradingSessionType } from '../types/grading_session_type'
import { gradingSessionType } from '../const/grading_session_type'
import { formatDate } from '@/utils/format'

interface ConfirmDeleteGradingSessionModalProps {
  open: boolean
  session: GradingSessionType | null
  loading: boolean
  onClose: () => void
  onConfirm: () => void
}

export default function ConfirmDeleteGradingSessionModal({
  open,
  session,
  loading,
  onClose,
  onConfirm,
}: ConfirmDeleteGradingSessionModalProps) {
  if (!session) return null

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Xác nhận xóa phiên chấm"
      maxWidth="md"
    >
      <div className="px-4 py-3">
        {/* Warning */}
        <div className="flex items-start gap-3 rounded-lg border border-danger/20 bg-danger/5 p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-danger/10 text-danger">
            <FiAlertTriangle size={20} />
          </div>

          <div>
            <p className="text-sm font-semibold text-text-primary">
              Bạn có chắc chắn muốn xóa phiên chấm này?
            </p>

            <p className="mt-1 text-sm text-text-secondary">
              Vui lòng kiểm tra thông tin trước khi xác nhận.
              Thao tác này có thể ảnh hưởng đến dữ liệu liên quan
              tùy theo quy tắc xử lý của hệ thống.
            </p>
          </div>
        </div>

        {/* Grading session information */}
        <div className="mt-4 space-y-3 rounded-lg border border-border-default bg-bg-surface p-4">
          <div>
            <p className="text-xs text-text-muted">
              Tên phiên chấm
            </p>

            <p className="mt-1 text-sm font-semibold text-text-primary">
              {session.title || 'Chưa có tên phiên chấm'}
            </p>
          </div>

          <div className="border-t border-border-default pt-3">
            <p className="text-xs text-text-muted">
              Loại phiên
            </p>

            <p className="mt-1 text-sm font-medium text-text-primary">
              {gradingSessionType[session.type]}
            </p>
          </div>

          <div className="border-t border-border-default pt-3">
            <p className="text-xs text-text-muted">
              Tổng bài cần chấm
            </p>

            <p className="mt-1 text-sm font-medium text-text-primary">
              {session.numberSubmissions ?? 0} bài
            </p>
          </div>

          <div className="border-t border-border-default pt-3">
            <p className="text-xs text-text-muted">
              Hạn chấm
            </p>

            <p className="mt-1 text-sm font-medium text-text-primary">
              {session.deadline
                ? formatDate(session.deadline)
                : 'Chưa xác định'}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 flex justify-end gap-2 border-t border-border-default pt-4">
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
            onClick={onConfirm}
            disabled={loading}
          >
            <FiTrash2 size={15} />
            {loading ? 'Đang xóa...' : 'Xác nhận xóa'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
