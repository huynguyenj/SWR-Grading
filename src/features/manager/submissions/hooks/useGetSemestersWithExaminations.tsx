import { useEffect, useState } from 'react'
import useApiCall from '@/hooks/useApiCall'
import type { PaginationType } from '@/types/pagination.type'
import type { SemesterWithExaminations } from '../types/semester_selection_type'

export default function useGetSemestersWithExaminations(
  enabled: boolean,
) {
  const { execute, loading } =
    useApiCall<PaginationType<SemesterWithExaminations>>()

  const [semesterDataList, setSemesterDataList] =
    useState<PaginationType<SemesterWithExaminations>>()

  const [currentPage, setCurrentPage] = useState(1)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    if (!enabled) return

    let isMounted = true

    const getSemesterList = async () => {
      const params = new URLSearchParams({
        Page: String(currentPage),
        PageSize: '10',
      })

      try {
        const data = await execute({
          apiUrl: `semesters/with-examinations?${params.toString()}`,
          method: 'get',
          type: 'private',
        })

        if (isMounted && data?.data) {
          setSemesterDataList(data.data)
        }
      } catch (error) {
        console.error('Failed to fetch semesters:', error)
      }
    }

    getSemesterList()

    return () => {
      isMounted = false
    }
  }, [enabled, currentPage, refreshKey])

  const refresh = () => {
    setRefreshKey((prev) => prev + 1)
  }

  return {
    semesterDataList,
    loading,
    currentPage,
    setCurrentPage,
    refresh,
  }
}