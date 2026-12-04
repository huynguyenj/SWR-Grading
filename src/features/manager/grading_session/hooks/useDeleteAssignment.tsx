
import useApiCall from "@/hooks/useApiCall"
import { toast } from "react-toastify"

interface UseDeleteAssignmentProps {
    gradingSessionId: string
    assignmentId: string
    onRefresh: () => void
}

export default function useDeleteAssignment({
    gradingSessionId,
    assignmentId,
    onRefresh,
}: UseDeleteAssignmentProps) {
    const { execute, loading } = useApiCall()

    const onDelete = async (): Promise<boolean> => {
        try {
            await execute({
                apiUrl: `/grading-sessions/${gradingSessionId}/assignments/${assignmentId}`,
                method: "del",
                type: "private",
            })

            toast.success("Xóa phân công thành công")
            onRefresh()

            return true
        } catch {
            toast.error("Không thể xóa phân công. Vui lòng thử lại.")
            return false
        }
    }

    return {
        onDelete,
        loading,
    }
}
