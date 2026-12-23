import { useState } from 'react'
import { FiDownload, FiFileText, FiLoader } from 'react-icons/fi'
import Modal from '@/components/ui/modal'
import Button from '@/components/ui/button'
import { formatDate } from '@/utils/format'
import type { FailingRubricType } from '../types/failing_rubric.type'
import FailingCriteriaItem from './FailingCriteriaItem'
import FailingRubricStatusBadge from './FailingRubricStatusBadge'

interface FailingRubricDetailModalProps {
  open: boolean
  onClose: () => void
  onRefresh: () => void
  failingRubric?: FailingRubricType
  downloading: boolean
  onDownload: (failingRubric: FailingRubricType) => void
}

export default function FailingRubricDetailModal({
  open,
  onClose,
  onRefresh,
  failingRubric,
  downloading,
  onDownload,
}: FailingRubricDetailModalProps) {
  // Mỗi lần chỉ sửa 1 tiêu chí
  const [editingId, setEditingId] = useState<string | null>(null)

  if (!open || !failingRubric) return null

  const criteria = failingRubric.criteria ?? []

  const handleClose = () => {
    setEditingId(null)
    onClose()
  }

  return (
    <Modal open={open} onClose={handleClose} title="Chi tiết tiêu chí" maxWidth="2xl">
      <div className="space-y-4 py-3 px-4">
        {/* Thông tin file */}
        <div className="rounded-lg border border-border-default bg-bg-muted/40 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-1.5">
              <FiFileText className="w-4 h-4 shrink-0 text-text-muted" />
              <p className="truncate font-medium text-text-primary">{failingRubric.fileName}</p>
            </div>
            <FailingRubricStatusBadge isCurrent={failingRubric.isCurrent} />
          </div>
          {failingRubric.fileDescription && (
            <p className="mt-1 text-sm text-text-secondary">{failingRubric.fileDescription}</p>
          )}
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-text-muted">
              Phiên bản v{failingRubric.version} · {failingRubric.uploadedByName} · {formatDate(failingRubric.createdDate)}
            </p>
            <Button
              variant="brand"
              size="sm"
              className="gap-1.5"
              aria-busy={downloading}
              // Không dùng disabled để nút giữ màu, chỉ chặn bấm lặp khi đang tải
              onClick={() => {
                if (!downloading) onDownload(failingRubric)
              }}
            >
              {downloading
                ? <FiLoader className="w-4 h-4 animate-spin" />
                : <FiDownload className="w-4 h-4" />}
              {downloading ? 'Đang tải...' : 'Tải xuống'}
            </Button>
          </div>
        </div>

        <p className="text-sm font-medium text-text-primary">
          Danh sách tiêu chí ({criteria.length})
        </p>

        {criteria.length === 0 ? (
          <div className="rounded-lg border border-border-default py-10 text-center">
            <p className="text-sm text-text-muted">File này chưa có tiêu chí nào.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {criteria.map((item) => (
              <FailingCriteriaItem
                key={item.failingCriteriaId}
                criteria={item}
                isEditing={editingId === item.failingCriteriaId}
                editDisabled={editingId !== null && editingId !== item.failingCriteriaId}
                onEdit={() => setEditingId(item.failingCriteriaId)}
                onCancel={() => setEditingId(null)}
                onRefresh={onRefresh}
              />
            ))}
          </div>
        )}
      </div>
    </Modal>
  )
}
