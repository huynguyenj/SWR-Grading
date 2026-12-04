import useApiCall from '@/hooks/useApiCall'
import { toast } from 'react-toastify'

interface UseDeleteExaminationSessionProps {
  examinationId: string
  sessionId: string
  onRefresh: () => void
}

export default function useDeleteExaminationSession({
  examinationId,
  sessionId,
  onRefresh,
}: UseDeleteExaminationSessionProps) {
  const { execute, loading } = useApiCall()

  const onDelete = async (): Promise<boolean> => {
    try {
      await execute({
        apiUrl: `/examinations/${examinationId}/sessions/${sessionId}`,
        method: 'del',
        type: 'private',
      })

      toast.success('Xóa đợt thi thành công')
      onRefresh()

      return true
    } catch {
      toast.error('Không thể xóa đợt thi. Vui lòng thử lại.')
      return false
    }
  }

  return { onDelete, loading }
}