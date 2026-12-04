import Modal from '@/components/ui/modal'
import Button from '@/components/ui/button'
import type { ExaminationType } from '../types/examination.type'
import useDeleteExamination from '../hooks/useDeleteExamination'
import { FiAlertTriangle } from 'react-icons/fi'

interface ConfirmDeleteExaminationModalProps {
  onClose: () => void
  onRefresh: () => void
  examination:  ExaminationType | null
}

export default function ConfirmDeleteExamModal({
  onClose,
  onRefresh,
  examination
}: ConfirmDeleteExaminationModalProps) {
  const { onDelete, loading } = useDeleteExamination({ onRefresh: onRefresh, selectedDeleteExaminationId: examination?.examinationId })
  if (!open) return null
  if (!examination) return null
  const handleDelete = async () => {
    const isSuccess = await onDelete()
    if (isSuccess) {
      onClose()
    }
  }
  return (
    <Modal open={examination != null} onClose={onClose} title="Xác nhận">
      <div className='px-2 py-3'>
                      <div className="flex items-start gap-3 rounded-lg border border-danger/20 bg-danger/5 p-4">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-danger/10 text-danger">
                              <FiAlertTriangle size={20} />
                          </div>
      
                          <div>
                              <p className="text-sm font-semibold text-text-primary">
                                  Bạn có chắc chắn muốn xóa kì thi này?
                              </p>
      
                              <p className="mt-1 text-sm text-text-secondary">
                                  Hành động này sẽ xóa kì thi vĩnh viễn
                              </p>
                          </div>
                      </div>
      <div className="px-5 py-4 space-y-4">
        <p className='text-m'>Bạn có chắc xóa đợt thi {examination.name} không ?</p>
        <div className="flex items-center justify-end gap-2 pt-2">
          <Button
            type="button"
            variant='basic'
            onClick={onClose}
          >
            Hủy
          </Button>
          <Button
            type="submit"
            variant='danger'
            onClick={handleDelete}
          >
            {loading ? 'Đang xóa...' : 'Đồng ý'}
          </Button>
        </div>
      </div>

      </div>
    </Modal>
  )
}