import { useState } from 'react'
import { FiInfo } from 'react-icons/fi'
import Modal from '@/components/ui/modal'
import Button from '@/components/ui/button'
import ExaminationSelect from '@/features/manager/dashboard/components/ExaminationSelect'
import useGetExaminationDetail from '@/features/admin/management/examination/hooks/useGetExaminationDetail'
import useAssignFailingRubricExamination from '../hooks/useAssignFailingRubricExamination'
import type { FailingRubricType } from '../types/failing_rubric.type'
import ExaminationDetailPanel from './ExaminationDetailPanel'

interface AssignExaminationModalProps {
  open: boolean
  onClose: () => void
  onRefresh: () => void
  failingRubric?: FailingRubricType
}

export default function AssignExaminationModal({
  open,
  onClose,
  onRefresh,
  failingRubric,
}: AssignExaminationModalProps) {
  const [examinationId, setExaminationId] = useState('')

  // Chỉ gọi detail khi modal đang mở và đã chọn kỳ thi
  const { examinationDetail, loading: detailLoading } = useGetExaminationDetail({
    examinationId: open ? examinationId : '',
  })
  const { onAssign, loading: assigning } = useAssignFailingRubricExamination({
    onRefresh,
    failingRubricId: failingRubric?.failingRubricId,
  })

  if (!open || !failingRubric) return null

  const isCurrentExamination = !!examinationId && examinationId === failingRubric.examinationId

  const handleClose = () => {
    setExaminationId('')
    onClose()
  }

  const handleAssign = async () => {
    const success = await onAssign(examinationId)
    if (success) handleClose()
  }

  return (
    <Modal open={open} onClose={handleClose} title="Gán kỳ thi áp dụng" maxWidth="2xl">
      <div className="space-y-4 px-4 py-3">
        <p className="text-sm text-text-secondary">
          File tiêu chí: <span className="font-medium text-text-primary">{failingRubric.fileName}</span>{' '}
          (v{failingRubric.version})
        </p>

        {failingRubric.examinationId ? (
          <p className="text-xs text-text-muted">File này đã được gán kỳ thi. Chọn kỳ thi khác để thay đổi.</p>
        ) : (
          <p className="text-xs text-text-muted">File này chưa được gán kỳ thi nào.</p>
        )}

        <ExaminationSelect
          value={examinationId}
          // "Tất cả kì thi" không phải 1 kỳ thi cụ thể => coi như chưa chọn
          onChange={(id) => setExaminationId(id === 'all' ? '' : id)}
        />

        {examinationId ? (
          <>
            {isCurrentExamination && (
              <div className="flex items-center gap-2 rounded-lg border border-success/30 bg-success/10 px-3 py-2 text-sm text-success">
                <FiInfo className="w-4 h-4 shrink-0" />
                Đây là kỳ thi đang được áp dụng cho file này.
              </div>
            )}
            <ExaminationDetailPanel examinationDetail={examinationDetail} loading={detailLoading} />
          </>
        ) : (
          <div className="rounded-lg border border-dashed border-border-default py-10 text-center">
            <p className="text-sm text-text-muted">Chọn một kỳ thi để xem thông tin chi tiết.</p>
          </div>
        )}

        <div className="flex items-center justify-end gap-2 border-t border-border-default pt-4">
          <Button variant="basic" onClick={handleClose} disabled={assigning}>
            Hủy
          </Button>
          <Button
            onClick={handleAssign}
            disabled={!examinationDetail || detailLoading || assigning || isCurrentExamination}
          >
            {assigning ? 'Đang gán...' : 'Chọn kỳ thi này'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
