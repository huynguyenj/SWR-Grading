
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { FiFileText, FiCpu } from 'react-icons/fi'
import { FaEye } from 'react-icons/fa'

import Modal from '@/components/ui/modal'
import Button from '@/components/ui/button'
import { formatDate } from '@/utils/format'

import type {
    GradingSessionType,
    MonitorAssignmentType,
} from '../types/grading_session_monitor'

import useMonitorAiGrade from '../hooks/useMonitorAiGrade'
import {
    getAssignmentStatus,
    getAssignmentStatusClass,
} from '../const/assignment_status'

interface MonitorGradingAssignmentsModalProps {
    session: GradingSessionType | null
    isOpen: boolean
    onClose: () => void
}

export default function MonitorGradingAssignmentsModal({
    session,
    isOpen,
    onClose,
}: MonitorGradingAssignmentsModalProps) {
    const navigate = useNavigate()

    const { handleAIGrade, loading: aiGrading } = useMonitorAiGrade()

    const [assignments, setAssignments] = useState<MonitorAssignmentType[]>([])
    const [editingAssignmentId, setEditingAssignmentId] = useState<string | null>(null)

    useEffect(() => {
        const initialLoad = () => {
            setAssignments(session?.assignments ?? [])
            setEditingAssignmentId(null)
        }
        initialLoad()
    }, [session])

    const handleViewSubmission = (submissionId: string) => {
        navigate(`/monitor/grading/submissions/${submissionId}`)
    }

    const handleStartAIGrading = (submissionId: string) => {
        if (aiGrading) return

        handleAIGrade(submissionId)
    }

    if (!session) return null

    return (
        <>
            <Modal
                open={isOpen}
                onClose={onClose}
                title="Chi tiết bài được phân công"
                maxWidth="full"
            >
                <div className="space-y-5 px-5 py-4">

                    {/* Session information */}
                    <div className="rounded-lg border border-border-default bg-bg-muted/40 p-4">
                        <h3 className="font-semibold text-text-primary">
                            {session.title}
                        </h3>

                        <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <p className="text-text-muted">Tổng bài nộp</p>
                                <p className="mt-1 font-medium text-text-primary">
                                    {session.numberSubmissions}
                                </p>
                            </div>

                            <div>
                                <p className="text-text-muted">Đã phân công</p>
                                <p className="mt-1 font-medium text-text-primary">
                                    {session.assignedCount}
                                </p>
                            </div>

                            <div>
                                <p className="text-text-muted">Hạn chấm</p>
                                <p className="mt-1 font-medium text-text-primary">
                                    {formatDate(session.deadline)}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Assignment list */}
                    <div>
                        <div className="mb-3 flex items-center gap-2">
                            <FiFileText
                                className="text-brand-orange"
                                size={18}
                            />

                            <h3 className="font-semibold text-text-primary">
                                Danh sách bài được giao
                            </h3>
                        </div>

                        <div className="overflow-hidden rounded-lg border border-border-default">
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[900px] text-left text-sm">
                                    <thead className="bg-bg-muted text-text-secondary">
                                        <tr>
                                            <th className="px-4 py-3 font-semibold">
                                                STT
                                            </th>
                                            <th className="px-4 py-3 font-semibold">
                                                Trạng thái
                                            </th>
                                            <th className="px-4 py-3 font-semibold">
                                                Sinh viên
                                            </th>
                                            <th className="px-4 py-3 font-semibold">
                                                Ngày phân công
                                            </th>
                                            <th className="px-4 py-3 font-semibold">
                                                Cập nhật
                                            </th>
                                            <th className="px-4 py-3 text-center font-semibold">
                                                Thao tác
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-border-default">
                                        {assignments.length === 0 ? (
                                            <tr>
                                                <td
                                                    colSpan={5}
                                                    className="px-4 py-8 text-center text-text-muted"
                                                >
                                                    Chưa có bài nộp nào được phân công.
                                                </td>
                                            </tr>
                                        ) : (
                                            assignments.map((assignment, index) => (
                                                <tr
                                                    key={assignment.assignmentId}
                                                    className="transition-colors hover:bg-bg-muted/50"
                                                >
                                                    <td className="px-4 py-3 text-text-secondary">
                                                        {index + 1}
                                                    </td>

                                                    <td className="px-4 py-3">
                                                        <span
                                                            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${getAssignmentStatusClass(assignment.status)}`}
                                                        >
                                                            {getAssignmentStatus(assignment.status)}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3 text-text-secondary">
                                                       {assignment.studentCode} - {assignment.studentName}
                                                    </td>
                                                    <td className="px-4 py-3 text-text-secondary">
                                                        {formatDate(assignment.assignedDate)}
                                                    </td>

                                                    <td className="px-4 py-3 text-text-secondary">
                                                        {formatDate(assignment.updatedDate)}
                                                    </td>

                                                    <td className="px-4 py-3">
                                                        <div className="flex items-center justify-center gap-2">
                                                            {/* AI Grading */}
                                                            <Button
                                                                variant="brand"
                                                                size="basic"
                                                                title="Chấm điểm bằng AI"
                                                                aria-label={`Chấm điểm AI bài nộp ${index + 1}`}
                                                                disabled={
                                                                    editingAssignmentId !== null
                                                                }
                                                                onClick={() =>
                                                                    handleStartAIGrading(
                                                                        assignment.submissionId
                                                                    )
                                                                }
                                                            >
                                                                <FiCpu className="h-4 w-4" />
                                                            </Button>

                                                            {/* View submission */}
                                                            <Button
                                                                variant="basic"
                                                                size="basic"
                                                                title="Xem bài nộp"
                                                                aria-label={`Xem bài nộp ${index + 1}`}
                                                                onClick={() =>
                                                                    handleViewSubmission(
                                                                        assignment.submissionId
                                                                    )
                                                                }
                                                            >
                                                                <FaEye className="h-4 w-4" />
                                                            </Button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex justify-end border-t border-border-default pt-4">
                        <Button
                            type="button"
                            onClick={onClose}
                            variant="basic"
                        >
                            Đóng
                        </Button>
                    </div>
                </div>
            </Modal>

            {/* AI Grading Loading Modal */}
            <Modal
                open={aiGrading}
                onClose={() => {}}
                title="AI đang chấm bài"
                maxWidth="sm"
            >
                <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
                    <div className="relative mb-5">
                        <div className="h-14 w-14 animate-spin rounded-full border-4 border-border-default border-t-brand-orange" />
                        <FiCpu className="absolute inset-0 m-auto h-6 w-6 text-brand-orange" />
                    </div>

                    <h3 className="text-base font-semibold text-text-primary">
                        Đang xử lý bài nộp
                    </h3>

                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-muted">
                        AI đang phân tích nội dung bài làm và thực hiện chấm điểm.
                        Vui lòng chờ trong giây lát.
                    </p>

                    <p className="mt-4 text-xs text-text-muted">
                        Quá trình này có thể mất một vài phút.
                    </p>
                </div>
            </Modal>
        </>
    )
}
