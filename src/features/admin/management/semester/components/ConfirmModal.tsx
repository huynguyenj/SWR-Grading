import Modal from '@/components/ui/modal'
import Button from '@/components/ui/button'
import useDeleteSemester from '../hooks/useDeleteSemester'
import type { SemesterType } from '../types/semester'
import { FiAlertTriangle } from 'react-icons/fi'

interface ConfirmDeleteSemesterModalProps {
  open: boolean
  onClose: () => void
  onRefresh: () => void
  semester?: SemesterType
}

export default function ConfirmDeleteSemesterModal({
  open,
  onClose,
  onRefresh,
  semester
}: ConfirmDeleteSemesterModalProps) {
  const { onDelete, loading } = useDeleteSemester({ onRefresh: onRefresh, selectedSemesterId: semester?.semesterId })
  if (!open) return null

  return (
    <Modal open={open} onClose={onClose} title="Xác nhận">
      <div className='px-2 py-3'>
                      <div className="flex items-start gap-3 rounded-lg border border-danger/20 bg-danger/5 p-4">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-danger/10 text-danger">
                              <FiAlertTriangle size={20} />
                          </div>
      
                          <div>
                              <p className="text-sm font-semibold text-text-primary">
                                  Bạn có chắc chắn muốn xóa học kì này?
                              </p>
      
                              <p className="mt-1 text-sm text-text-secondary">
                                  Hành động này sẽ xóa học kì vĩnh viễn
                              </p>
                          </div>
                      </div>
      <div className="px-5 py-4 space-y-4">
        <p className='text-m'>Bạn có chắc muốn xóa {semester?.name} không ?</p>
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
            onClick={onDelete}
            className='disabled:bg-bg-muted text-white'
          >
            {loading ? 'Đang xóa...' : 'Đồng ý'}
          </Button>
        </div>
      </div>
      </div>
    </Modal>
  )
}