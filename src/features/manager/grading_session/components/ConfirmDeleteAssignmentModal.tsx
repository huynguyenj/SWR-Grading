
import { FiAlertTriangle, FiTrash2 } from "react-icons/fi"

import Modal from "@/components/ui/modal"
import Button from "@/components/ui/button"

import type { AssignmentType } from "../types/assignment_type"

interface ConfirmDeleteAssignmentModalProps {
    open: boolean
    assignment: AssignmentType | null
    loading: boolean
    onClose: () => void
    onConfirm: () => void
}

export default function ConfirmDeleteAssignmentModal({
    open,
    assignment,
    loading,
    onClose,
    onConfirm,
}: ConfirmDeleteAssignmentModalProps) {
    if (!assignment) return null

    return (
        <Modal
            open={open}
            onClose={onClose}
            title="Xác nhận xóa phân công"
            maxWidth="md"
        >
            <div className="px-4 py-3">
                <div className="flex items-start gap-3 rounded-lg border border-danger/20 bg-danger/5 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-danger/10 text-danger">
                        <FiAlertTriangle size={20} />
                    </div>

                    <div>
                        <p className="text-sm font-semibold text-text-primary">
                            Bạn có chắc chắn muốn xóa phân công này?
                        </p>

                        <p className="mt-1 text-sm text-text-secondary">
                            Hành động này sẽ xóa phân công của sinh viên
                            khỏi giảng viên được chỉ định.
                        </p>
                    </div>
                </div>

                <div className="mt-4 space-y-3 rounded-lg border border-border-default bg-bg-surface p-4">
                    <div>
                        <p className="text-xs text-text-muted">
                            Giảng viên
                        </p>

                        <p className="mt-1 text-sm font-medium text-text-primary">
                            {assignment.staff.fullName}
                        </p>

                        <p className="text-xs text-text-secondary">
                            {assignment.staff.staffCode}
                        </p>
                    </div>

                    <div className="border-t border-border-default pt-3">
                        <p className="text-xs text-text-muted">
                            Sinh viên
                        </p>

                        <p className="mt-1 text-sm font-medium text-text-primary">
                            {assignment.student.fullName}
                        </p>

                        <p className="text-xs text-text-secondary">
                            {assignment.student.studentCode}
                        </p>
                    </div>
                </div>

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

                        {loading ? "Đang xóa..." : "Xác nhận xóa"}
                    </Button>
                </div>
            </div>
        </Modal>
    )
}
