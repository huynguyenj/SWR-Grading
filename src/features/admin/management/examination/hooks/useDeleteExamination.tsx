import useApiCall from "@/hooks/useApiCall"
import { toast } from "react-toastify"

export default function useDeleteExamination({ onRefresh, selectedDeleteExaminationId}: { onRefresh: () => void, selectedDeleteExaminationId?: string }) {
    const { execute, loading } = useApiCall()
    const onDelete = async () => {      
        const response = await execute({
              apiUrl: `examinations/${selectedDeleteExaminationId}`,
              method: 'del',
              type: 'private',
        })
        if (response.error) {
            toast.error(response.error.message)
            return false
        }
        onRefresh()
        toast.success('Xóa kì thi thành công')
        return true
    }
    return { onDelete, loading }
}
