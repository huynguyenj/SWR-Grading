import useApiCall from '@/hooks/useApiCall'
import { toast } from 'react-toastify'

export default function useAssignFailingRubricExamination({
  onRefresh,
  failingRubricId,
}: {
  onRefresh?: () => void
  failingRubricId?: string
}) {
  const { execute, loading } = useApiCall()

  /** Gán kỳ thi áp dụng cho file tiêu chí. Trả về true nếu thành công */
  const onAssign = async (examinationId: string): Promise<boolean> => {
    if (!failingRubricId || !examinationId) return false

    const response = await execute({
      apiUrl: `failing-rubrics/${failingRubricId}/examination`,
      method: 'put',
      type: 'private',
      body: { examinationId },
    })

    if (response.error) {
      toast.error(response.error.message || 'Gán kỳ thi thất bại')
      return false
    }

    onRefresh?.()
    toast.success('Gán kỳ thi áp dụng thành công')
    return true
  }

  return { onAssign, loading }
}
