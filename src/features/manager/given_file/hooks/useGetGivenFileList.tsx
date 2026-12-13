import { useEffect, useState } from 'react'
import useApiCall from '@/hooks/useApiCall'
import type { GivenFile } from '@/features/manager/given_file/types'

export default function useGetGivenFileList() {
  const { execute } = useApiCall<GivenFile[]>()
  const [files, setFiles] = useState<GivenFile[]>([])
  // true ngay từ đầu để trang không nháy "chưa có dữ liệu" trước lần tải đầu tiên
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    let ignore = false

    const getGivenFileList = async () => {
      const response = await execute({
        apiUrl: 'given-files',
        method: 'get',
        type: 'private',
      })

      if (ignore) return

      if (response.error) {
        setError(response.error.message || 'Không tải được dữ liệu given file.')
      } else {
        setFiles(response.data ?? [])
        setError('')
      }
      setLoading(false)
    }

    getGivenFileList()

    return () => {
      ignore = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshKey])

  const refresh = () => {
    setRefreshKey((prev) => prev + 1)
  }

  return { files, loading, error, refresh }
}