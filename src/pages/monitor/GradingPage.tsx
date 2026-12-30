import Pagination from '@/components/ui/pagination'
import MonitorGradingAssignmentsModal from '@/features/lecturer/grading_sessions/components/MonitorGradingAssignmentModal'
import MonitorGradingSessionTable from '@/features/lecturer/grading_sessions/components/MonitorGradingSessionTable'
import useGetMonitorGradingSession from '@/features/lecturer/grading_sessions/hooks/useGetMonitorGradingSession'
import type { GradingSessionType } from '@/features/lecturer/grading_sessions/types/grading_session_monitor'
import Button from '@/components/ui/button'
import ConfirmAiGradeAssignedModal from '@/features/lecturer/grading_sessions/components/ConfirmAiGradeAssignedModal'
import useMonitorAiGradeAssigned from '@/features/lecturer/grading_sessions/hooks/useMonitorAiGradeAssigned'
import { useState } from 'react'
import { FiCpu, FiLoader } from 'react-icons/fi'

export default function GradingPage() {
    const {
        gradingSessionDataList,
        loading,
        currentGradingSessionPage,
        pageGradingSessionSize,
        setCurrentGradingSessionPage,
        setPageGradingSessionSize,
        refresh
    } = useGetMonitorGradingSession()

    // AI chấm lại toàn bộ bài được phân công
    const [confirmAiGradeOpen, setConfirmAiGradeOpen] = useState(false)
    const { handleAiGradeAssigned, loading: aiGrading } = useMonitorAiGradeAssigned({ onRefresh: refresh })

    const handleConfirmAiGrade = async () => {
        const success = await handleAiGradeAssigned()
        if (success) setConfirmAiGradeOpen(false)
    }

    const [selectedGradingSession, setSelectedGradingSession] =
        useState<GradingSessionType | null>(null)

    const [assignmentModalOpen, setAssignmentModalOpen] = useState(false)

    const handleOpenAssignments = (session: GradingSessionType) => {
        setSelectedGradingSession(session)
        setAssignmentModalOpen(true)
    }

    const handleCloseAssignments = () => {
        setSelectedGradingSession(null)
        setAssignmentModalOpen(false)
    }

    return (
        <div className="space-y-5">
            {/* Header */}
            <div>
                <h1 className="text-xl font-semibold text-text-primary">
                    Các phiên chấm bài
                </h1>

                <p className="mt-1 text-sm text-text-secondary">
                    Theo dõi các phiên chấm và danh sách bài thi được phân công.
                </p>
            </div>

            {/* Actions */}
            <div className="flex justify-end">
                <Button
                    size="sm"
                    onClick={() => setConfirmAiGradeOpen(true)}
                    disabled={aiGrading}
                >
                    {aiGrading ? (
                        <FiLoader className="h-4 w-4 animate-spin" />
                    ) : (
                        <FiCpu className="h-4 w-4" />
                    )}
                    {aiGrading ? 'Đang chấm...' : 'AI chấm lại tất cả'}
                </Button>
            </div>

            {/* Grading session table */}
            <MonitorGradingSessionTable
                sessions={gradingSessionDataList?.items}
                loading={loading}
                onViewAssignments={handleOpenAssignments}
            />

            {/* Pagination */}
            {gradingSessionDataList &&
                gradingSessionDataList.totalPages > 0 && (
                    <Pagination
                        currentPage={currentGradingSessionPage}
                        onPageChange={setCurrentGradingSessionPage}
                        totalPages={gradingSessionDataList.totalPages}
                        onPageSizeChange={(size) => {
                            setPageGradingSessionSize(size)
                            setCurrentGradingSessionPage(1)
                        }}
                        pageSize={pageGradingSessionSize}
                    />
                )}

            {/* Assignment detail modal */}
            <MonitorGradingAssignmentsModal
                session={selectedGradingSession}
                isOpen={assignmentModalOpen}
                onClose={handleCloseAssignments}
            />

            {/* Confirm AI re-grade all */}
            <ConfirmAiGradeAssignedModal
                open={confirmAiGradeOpen}
                onClose={() => setConfirmAiGradeOpen(false)}
                onConfirm={handleConfirmAiGrade}
                loading={aiGrading}
            />
        </div>
    )
}