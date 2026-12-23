import { FiCalendar, FiEdit2, FiEye, FiFileText, FiTrash } from 'react-icons/fi'
import Button from '@/components/ui/button'
import Loading_Circle from '@/components/ui/loading_circle'
import { formatDate } from '@/utils/format'
import type { FailingRubricType } from '../types/failing_rubric.type'
import FailingRubricStatusBadge from './FailingRubricStatusBadge'

interface FailingRubricTableProps {
  failingRubrics?: FailingRubricType[]
  loading: boolean
  onViewDetail: (failingRubric: FailingRubricType) => void
  onAssignExamination: (failingRubric: FailingRubricType) => void
  onUpdate: (failingRubric: FailingRubricType) => void
  onDelete: (failingRubric: FailingRubricType) => void
}

export default function FailingRubricTable({
  failingRubrics,
  loading,
  onViewDetail,
  onAssignExamination,
  onUpdate,
  onDelete,
}: FailingRubricTableProps) {
  if (loading) {
    return <Loading_Circle />
  }

  if (!failingRubrics || failingRubrics.length === 0) {
    return (
      <div className="rounded-lg border border-border-default bg-bg-primary py-16 text-center">
        <p className="text-sm text-text-muted">Chưa có file tiêu chí nào.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-border-default bg-bg-primary">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border-default bg-bg-muted/50 text-left">
            <th className="px-4 py-3 font-medium text-text-secondary">Tên file</th>
            <th className="px-4 py-3 font-medium text-text-secondary">Mô tả</th>
            <th className="px-4 py-3 font-medium text-text-secondary">Phiên bản</th>
            <th className="px-4 py-3 font-medium text-text-secondary">Số tiêu chí</th>
            <th className="px-4 py-3 font-medium text-text-secondary">Trạng thái</th>
            <th className="px-4 py-3 font-medium text-text-secondary">Người tải lên</th>
            <th className="px-4 py-3 font-medium text-text-secondary">Ngày tạo</th>
            <th className="px-4 py-3 font-medium text-text-secondary text-right">Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {failingRubrics.map((failingRubric) => {
            return (
            <tr
              key={failingRubric.failingRubricId}
              className="border-b border-border-default last:border-0 hover:bg-bg-muted/40 transition-colors"
            >
              <td className="px-4 py-3 font-medium text-text-primary">
                <div className="flex items-center gap-1.5">
                  <FiFileText className="w-4 h-4 shrink-0 text-text-muted" />
                  <span className="truncate max-w-60">{failingRubric.fileName}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-text-secondary max-w-72">
                <span className="line-clamp-2">{failingRubric.fileDescription || '—'}</span>
              </td>
              <td className="px-4 py-3 text-text-secondary">v{failingRubric.version}</td>
              <td className="px-4 py-3 text-text-secondary">{failingRubric.criteriaCount}</td>
              <td className="px-4 py-3">
                <FailingRubricStatusBadge isCurrent={failingRubric.isCurrent} />
              </td>
              <td className="px-4 py-3 text-text-secondary">{failingRubric.uploadedByName}</td>
              <td className="px-4 py-3 text-text-secondary">{formatDate(failingRubric.createdDate)}</td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-1">
                  <Button
                    variant="basic"
                    className="p-1.5 text-text-muted hover:text-text-primary"
                    aria-label="Xem chi tiết"
                    title="Xem chi tiết"
                    onClick={() => onViewDetail(failingRubric)}
                  >
                    <FiEye className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="brand"
                    className="p-1.5"
                    aria-label="Gán kỳ thi áp dụng"
                    title={failingRubric.examinationId ? 'Đổi kỳ thi áp dụng' : 'Gán kỳ thi áp dụng'}
                    onClick={() => onAssignExamination(failingRubric)}
                  >
                    <FiCalendar className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="basic"
                    className="p-1.5 text-text-muted hover:text-text-primary"
                    aria-label="Cập nhật"
                    onClick={() => onUpdate(failingRubric)}
                  >
                    <FiEdit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="danger"
                    className="p-1.5"
                    aria-label="Xóa"
                    onClick={() => onDelete(failingRubric)}
                  >
                    <FiTrash className="w-4 h-4" />
                  </Button>
                </div>
              </td>
            </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
