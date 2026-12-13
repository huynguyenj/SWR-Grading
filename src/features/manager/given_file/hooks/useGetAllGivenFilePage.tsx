import { useEffect, useState } from 'react'
import useApiCall from '@/hooks/useApiCall'
import type { PaginationType } from '@/types/pagination.type'

const PAGE_SIZE = 10

/** Gom toàn bộ các trang của một API phân trang (dùng cho dropdown / thống kê cần đủ dữ liệu). */
export default function useGetAllGiveFilePages<T>(apiUrl: string) {
  const { execute } = useApiCall<PaginationType<T>>()
  const [items, setItems] = useState<T[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    let ignore = false

    const getAllPages = async () => {
      const collected: T[] = []

      for (let page = 1; ; page++) {
        const response = await execute({
          apiUrl: `${apiUrl}?Page=${page}&PageSize=${PAGE_SIZE}`,
          method: 'get',
          type: 'private',
        })

        if (ignore) return

        if (response.error || !response.data) {
          setError(response.error?.message || 'Không tải được dữ liệu.')
          setLoading(false)
          return
        }

        collected.push(...response.data.items)
        if (!response.data.hasNext) break
      }

      setItems(collected)
      setError('')
      setLoading(false)
    }

    getAllPages()

    return () => {
      ignore = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiUrl, refreshKey])

  const refresh = () => {
    setRefreshKey((prev) => prev + 1)
  }

  return { items, loading, error, refresh }
}