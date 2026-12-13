import useApiCall from '@/hooks/useApiCall'
import { toast } from 'react-toastify'

export default function useSetCurrentGivenFile({ onRefresh }: { onRefresh?: () => void }) {
  const { execute, loading } = useApiCall()

  /** Trả về true nếu đổi bản hiện hành thành công */
  const setCurrent = async (givenFileId: string): Promise<boolean> => {
    const response = await execute({
      apiUrl: `given-files/${givenFileId}/current`,
      method: 'put',
      type: 'private',
    })

    // Dữ liệu có thể là lý do bị từ chối (người khác vừa đổi, đã tới ngày thi) nên luôn tải lại
    onRefresh?.()

    if (response.error) {
      toast.error(response.error.message)
      return false
    }

    toast.success('Đã đổi bản hiện hành')
    return true
  }

  return { setCurrent, loading }
}