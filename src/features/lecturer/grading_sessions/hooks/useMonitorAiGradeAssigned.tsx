import useApiCall from '@/hooks/useApiCall'
import { useAuthStore } from '@/features/authentication/store/auth-store'
import { toast } from 'react-toastify'

/** AI chấm lại toàn bộ bài được phân công cho monitor đang đăng nhập */
export default function useMonitorAiGradeAssigned({ onRefresh }: { onRefresh?: () => void }) {
  const { execute, loading } = useApiCall()
  const monitorId = useAuthStore((state) => state.userId)

  /** Trả về true nếu thành công */
  const handleAiGradeAssigned = async (): Promise<boolean> => {
    if (!monitorId) {
      toast.error('Không xác định được giám khảo, vui lòng đăng nhập lại')
      return false
    }

    const response = await execute({
      apiUrl: `monitors/${monitorId}/grade-assigned`,
      method: 'post',
      type: 'private',
    })

    if (response.error) {
      toast.error(response.error.message || 'AI chấm lại thất bại')
      return false
    }

    onRefresh?.()
    toast.success('AI đã chấm lại các bài được phân công')
    return true
  }

  return { handleAiGradeAssigned, loading }
}
