import { apiPrivate } from '@/config/axiox.config'
import { useState } from 'react'
import { toast } from 'react-toastify'
import type { FailingRubricType } from '../types/failing_rubric.type'

export default function useDownloadFailingRubric() {
  // id của file đang tải, để chỉ khoá đúng nút của dòng đó
  const [downloadingId, setDownloadingId] = useState<string | null>(null)

  const handleDownload = async (failingRubric: FailingRubricType) => {
    try {
      setDownloadingId(failingRubric.failingRubricId)
      // Blob đi thẳng qua axios (useApiCall không hỗ trợ responseType blob)
      const response: Blob = await apiPrivate.get(
        `failing-rubrics/${failingRubric.failingRubricId}/download`,
        { responseType: 'blob' },
      )
      const url = window.URL.createObjectURL(response)
      const link = document.createElement('a')
      link.href = url
      link.download = failingRubric.fileName
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch {
      toast.error('Không tải được file tiêu chí')
    } finally {
      setDownloadingId(null)
    }
  }

  return { handleDownload, downloadingId }
}
