import useApiCall from '@/hooks/useApiCall'
import type { ExaminationDetailType } from '../types/examination.type'
import { useEffect, useState } from 'react'

interface DetailResult {
  id: string
  data?: ExaminationDetailType
}

export default function useGetExaminationDetail({ examinationId }: { examinationId: string }) {
  const { execute, loading } = useApiCall<ExaminationDetailType>()
  const [result, setResult] = useState<DetailResult>()
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    // Chưa chọn examination => không gọi API
    if (!examinationId) return

    // Bỏ qua response cũ khi examinationId đã đổi / component unmount
    let ignore = false

    const getExaminationDetail = async () => {
      const response = await execute({
        apiUrl: `examinations/${examinationId}`,
        method: 'get',
        type: 'private',
      })

      if (!ignore) {
        setResult({ id: examinationId, data: response.data })
      }
    }

    getExaminationDetail()

    return () => {
      ignore = true
    }
  }, [examinationId, refreshKey])

  // Chỉ dùng data đúng với examinationId hiện tại (không hiện data của kỳ thi trước)
  const examinationDetail = result?.id === examinationId ? result.data : undefined

  // Loading ngay từ render đầu tiên sau khi đổi id (trước khi effect kịp chạy)
  const isFetching = !!examinationId && result?.id !== examinationId

  const refresh = () => {
    setRefreshKey((prev) => prev + 1)
  }

  return { examinationDetail, loading: loading || isFetching, refresh }
}