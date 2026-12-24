import { apiPrivate } from '@/config/axiox.config'
import { useState } from 'react'
import { toast } from 'react-toastify'

export default function useDownloadExaminationGivenFile() {
  const [downloading, setDownloading] = useState(false)

  /** Tải given file đang gán cho kỳ thi (file .docx) */
  const handleDownload = async (givenFileId: string, givenFileName?: string | null) => {
    if (downloading) return
    try {
      setDownloading(true)
      // Blob đi thẳng qua axios (useApiCall không hỗ trợ responseType blob)
      const response: Blob = await apiPrivate.get(`given-files/${givenFileId}/download`, {
        responseType: 'blob',
      })
      const name = givenFileName || 'given-file'
      const url = window.URL.createObjectURL(response)
      const link = document.createElement('a')
      link.href = url
      link.download = name.toLowerCase().endsWith('.docx') ? name : `${name}.docx`
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch {
      toast.error('Không tải được given file')
    } finally {
      setDownloading(false)
    }
  }

  return { handleDownload, downloading }
}
