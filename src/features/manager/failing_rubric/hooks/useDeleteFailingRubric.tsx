import useApiCall from '@/hooks/useApiCall'
import { toast } from 'react-toastify'

export default function useDeleteFailingRubric({
  onRefresh,
  selectedFailingRubricId,
}: {
  onRefresh: () => void
  selectedFailingRubricId?: string
}) {
  const { execute, loading } = useApiCall()

  /** Trả về true nếu xoá thành công */
  const onDelete = async (): Promise<boolean> => {
    if (!selectedFailingRubricId) return false

    const response = await execute({
      apiUrl: `failing-rubrics/${selectedFailingRubricId}`,
      method: 'del',
      type: 'private',
    })

    if (response.error) {
      toast.error(response.error.message || 'Xóa tiêu chí thất bại')
      return false
    }

    onRefresh()
    toast.success('Xóa tiêu chí thành công')
    return true
  }

  return { onDelete, loading }
}
