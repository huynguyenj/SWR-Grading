import useApiCall from '@/hooks/useApiCall'
import { toast } from 'react-toastify'

export default function useUpdateExaminationGivenFile({ onRefresh }: { onRefresh?: () => void }) {
  const { execute, loading } = useApiCall()

  /** Trả về true nếu đổi given file cho kỳ thi thành công */
  const updateExaminationFile = async (
    examinationId: string,
    givenFileId: string,
  ): Promise<boolean> => {
    const response = await execute({
      apiUrl: `examinations/${examinationId}/given-file`,
      method: 'put',
      type: 'private',
      body: { givenFileId },
    })

    // Dữ liệu có thể là lý do bị từ chối (đã tới ngày thi) nên luôn tải lại
    onRefresh?.()

    if (response.error) {
      toast.error(response.error.message)
      return false
    }

    toast.success('Đã đổi given file cho kỳ thi')
    return true
  }

  return { updateExaminationFile, loading }
}