
import { useState } from 'react'
import {
  FiCalendar,
  FiClock,
  FiFileText,
  FiLayers,
  FiTrash2,
} from 'react-icons/fi'

import type { GradingSessionType } from '../types/grading_session_type'
import { formatDate } from '@/utils/format'
import Button from '@/components/ui/button'
import { FaEye, FaTasks } from 'react-icons/fa'
import Loading_Circle from '@/components/ui/loading_circle'
import { gradingSessionType } from '../const/grading_session_type'

import useDeleteGradingSession from '../hooks/useDeleteGradingSession'
import ConfirmDeleteGradingSessionModal from './ConfirmDeleteGradingSessionModal'

interface GradingSessionTableProps {
  sessions?: GradingSessionType[]
  loading?: boolean
  onViewAssignment: (gradingSessionId: string) => void
  onAssign: (gradingSession: GradingSessionType) => void
  onRefresh: () => void
}

function formatDeadline(deadline?: string): string {
  if (!deadline) return 'Chưa xác định'
  return formatDate(deadline)
}

export default function GradingSessionTable({
  sessions,
  loading = false,
  onViewAssignment,
  onAssign,
  onRefresh,
}: GradingSessionTableProps) {
  const [selectedSession, setSelectedSession] =
    useState<GradingSessionType | null>(null)

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  const {
    onDelete,
    loading: deleting,
  } = useDeleteGradingSession({
    examinationSessionId: selectedSession?.examinationSessionId ?? '',
    gradingSessionId: selectedSession?.gradingSessionId ?? '',
    onRefresh,
  })

  // Mở modal xác nhận xóa.
  const handleOpenDeleteModal = (session: GradingSessionType) => {
    setSelectedSession(session)
    setIsDeleteModalOpen(true)
  }

  // Đóng modal xác nhận xóa.
  const handleCloseDeleteModal = () => {
    if (deleting) return

    setIsDeleteModalOpen(false)
    setSelectedSession(null)
  }

  // Xác nhận xóa phiên chấm.
  const handleConfirmDelete = async () => {
    const success = await onDelete()

    if (success) {
      setIsDeleteModalOpen(false)
      setSelectedSession(null)
    }
  }

  // Loading state
  if (loading) {
    return <Loading_Circle />
  }

  // Empty state
  if (!sessions?.length) {
    return (
      <div className="rounded-lg border border-border-default bg-bg-primary py-16 text-center">
        <FiLayers className="mx-auto mb-3 h-8 w-8 text-text-muted" />

        <p className="text-sm font-medium text-text-primary">
          Chưa có phiên chấm nào
        </p>

        <p className="mt-1 text-xs text-text-muted">
          Danh sách các phiên chấm sẽ được hiển thị tại đây.
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="overflow-x-auto rounded-lg border border-border-default bg-bg-primary">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border-default bg-bg-muted/50 text-left">
              <th className="px-4 py-3 font-medium text-text-secondary">
                Phiên chấm
              </th>

              <th className="px-4 py-3 font-medium text-text-secondary">
                Loại phiên
              </th>

              <th className="px-4 py-3 font-medium text-text-secondary">
                Hạn chấm
              </th>

              <th className="px-4 py-3 font-medium text-text-secondary">
                Tổng bài cần chấm
              </th>

              <th className="px-4 py-3 font-medium text-text-secondary">
                Ngày tạo
              </th>

              <th className="px-4 py-3 font-medium text-text-secondary">
                Cập nhật lần cuối
              </th>

              <th className="px-4 py-3 font-medium text-text-secondary">
                Thao tác
              </th>
            </tr>
          </thead>

          <tbody>
            {sessions.map((session) => (
              <tr
                key={session.gradingSessionId}
                className="border-b border-border-default last:border-0 transition-colors hover:bg-bg-muted/40"
              >
                {/* Grading session */}
                <td className="px-4 py-3">
                  <div className="flex items-start gap-2">
                    <FiLayers className="mt-0.5 h-4 w-4 shrink-0 text-text-muted" />

                    <div>
                      <p className="font-medium text-text-primary">
                        {session.title || 'Chưa có tên phiên chấm'}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Grading session type */}
                <td className="px-4 py-3">
                  <div className="flex items-start gap-2">
                    <FiFileText className="mt-0.5 h-4 w-4 shrink-0 text-text-muted" />

                    <div>
                      <p className="font-medium text-text-primary">
                        {gradingSessionType[session.type]}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Deadline */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1.5 text-text-secondary">
                    <FiCalendar className="h-3.5 w-3.5 shrink-0 text-text-muted" />

                    <span>
                      {formatDeadline(session.deadline)}
                    </span>
                  </div>
                </td>

                {/* Number of submissions */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <FiFileText className="h-3.5 w-3.5 text-text-muted" />

                    <span className="font-medium text-text-primary">
                      {session.unassignedSubmissions ?? 0}
                    </span>

                    <span className="text-xs text-text-muted">
                      bài
                    </span>
                  </div>
                </td>

                {/* Created date */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1.5 text-text-secondary">
                    <FiCalendar className="h-3.5 w-3.5 shrink-0 text-text-muted" />

                    <span>
                      {session.createdDate
                        ? formatDate(session.createdDate)
                        : 'Chưa xác định'}
                    </span>
                  </div>
                </td>

                {/* Updated date */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1.5 text-text-secondary">
                    <FiClock className="h-3.5 w-3.5 shrink-0 text-text-muted" />

                    <span>
                      {session.updatedDate
                        ? formatDate(session.updatedDate)
                        : 'Chưa xác định'}
                    </span>
                  </div>
                </td>

                {/* Actions */}
                <td className="px-4 py-3">
                  <div className="grid grid-cols-3 gap-2">
                    <Button
                      type="button"
                      onClick={() =>
                        onViewAssignment(session.gradingSessionId)
                      }
                      variant="basic"
                      title="Xem phân công"
                    >
                      <FaEye className="size-4" />
                    </Button>

                    <Button
                      type="button"
                      variant="basic"
                      onClick={() => onAssign(session)}
                      title="Phân công"
                    >
                      <FaTasks className="size-4" />
                    </Button>

                    <Button
                      type="button"
                      variant="danger"
                      onClick={() => handleOpenDeleteModal(session)}
                      title="Xóa phiên chấm"
                      disabled={deleting}
                    >
                      <FiTrash2 className="size-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Delete confirmation modal */}
      <ConfirmDeleteGradingSessionModal
        open={isDeleteModalOpen}
        session={selectedSession}
        loading={deleting}
        onClose={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
      />
    </>
  )
}
