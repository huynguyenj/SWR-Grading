
import useApiCall from '@/hooks/useApiCall'
import { toast } from 'react-toastify'

interface UseDeleteGradingSessionProps {
  examinationSessionId: string
  gradingSessionId: string
  onRefresh: () => void
}

export default function useDeleteGradingSession({
  examinationSessionId,
  gradingSessionId,
  onRefresh,
}: UseDeleteGradingSessionProps) {
  const { execute, loading } = useApiCall()

  const onDelete = async (): Promise<boolean> => {
    try {
      await execute({
        apiUrl: `/sessions/${examinationSessionId}/grading-sessions/${gradingSessionId}`,
        method: 'del',
        type: 'private',
      })

      toast.success('Xóa phiên chấm thành công')
      onRefresh()

      return true
    } catch {
      toast.error('Không thể xóa phiên chấm. Vui lòng thử lại.')
      return false
    }
  }

  return {
    onDelete,
    loading,
  }
}
