import Modal from '@/components/ui/modal'
import Button from '@/components/ui/button'
import type { ExamSessionType } from '@/features/manager/examination_session/types/exam_session_type'
import { formatDate } from '@/utils/format'

interface ConfirmDeleteExaminationSessionModalProps {
  open: boolean
  session: ExamSessionType | null
  loading: boolean
  onClose: () => void
  onConfirm: () => void
}

export default function ConfirmDeleteExaminationSessionModal({
  open,
  session,
  loading,
  onClose,
  onConfirm,
}: ConfirmDeleteExaminationSessionModalProps) {
  if (!session) return null

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Xác nhận xóa đợt thi"
      maxWidth="md"
    >
      <div className="space-y-4 px-4 py-3">
        <p className="text-sm text-text-secondary">
          Bạn có chắc chắn muốn xóa đợt thi này không?
        </p>

        <div className="space-y-2 rounded-lg border border-border-default bg-bg-muted p-4">
          <div className="flex justify-between gap-4 text-sm">
            <span className="text-text-secondary">Mã đợt thi</span>
            <span className="font-medium text-text-primary">
              {session.examinationCode || '-'}
            </span>
          </div>

          <div className="flex justify-between gap-4 text-sm">
            <span className="text-text-secondary">Tên kỳ thi</span>
            <span className="text-right font-medium text-text-primary">
              {session.examination?.name || '-'}
            </span>
          </div>

          <div className="flex justify-between gap-4 text-sm">
            <span className="text-text-secondary">Học kỳ</span>
            <span className="font-medium text-text-primary">
              {session.semester?.semesterCode ||
                session.semester?.name ||
                '-'}
            </span>
          </div>

          <div className="flex justify-between gap-4 text-sm">
            <span className="text-text-secondary">Ngày thi</span>
            <span className="font-medium text-text-primary">
              {session.startDate ? formatDate(session.startDate) : '-'}
            </span>
          </div>
        </div>

        <p className="text-sm text-danger">
          Lưu ý: Việc xóa có thể ảnh hưởng đến dữ liệu liên quan theo quy tắc
          xử lý của hệ thống.
        </p>

        <div className="flex justify-end gap-2">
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
            {loading ? 'Đang xóa...' : 'Xác nhận xóa'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}