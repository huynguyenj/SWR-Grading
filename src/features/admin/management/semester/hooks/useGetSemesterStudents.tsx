import useApiCall from '@/hooks/useApiCall'
import useDebounce from '@/hooks/useDebounce'
import type { PaginationType } from '@/types/pagination.type'
import { useEffect, useState } from 'react'
import type { SemesterStudentType } from '../types/semester'

/** Danh sách sinh viên của học kỳ (phân trang + tìm kiếm). Bỏ qua khi semesterId rỗng. */
export default function useGetSemesterStudents({ semesterId }: { semesterId: string }) {
  const { execute, loading } = useApiCall<PaginationType<SemesterStudentType>>()
  const [semesterStudentDataList, setSemesterStudentDataList] = useState<PaginationType<SemesterStudentType>>()
  const [currentSemesterStudentPage, setCurrentSemesterStudentPage] = useState(1)
  const [pageSemesterStudentSize, setPageSemesterStudentSize] = useState(10)
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 500)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    if (!semesterId) return

    // Bỏ qua response cũ khi đổi học kỳ / trang / từ khoá
    let ignore = false

    const getSemesterStudents = async () => {
      const params = new URLSearchParams({
        Page: String(currentSemesterStudentPage),
        PageSize: String(pageSemesterStudentSize),
      })
      if (debouncedSearch.trim()) params.set('Search', debouncedSearch.trim())

      const res = await execute({
        apiUrl: `semesters/${semesterId}/students?${params.toString()}`,
        method: 'get',
        type: 'private',
      })
      if (!ignore) setSemesterStudentDataList(res.data ?? undefined)
    }

    getSemesterStudents()

    return () => {
      ignore = true
    }
  }, [semesterId, currentSemesterStudentPage, pageSemesterStudentSize, debouncedSearch, refreshKey])

  const refresh = () => setRefreshKey((prev) => prev + 1)

  /** Đổi từ khoá -> quay về trang 1 */
  const handleSearchChange = (value: string) => {
    setSearch(value)
    setCurrentSemesterStudentPage(1)
  }

  /** Đổi số dòng/trang -> quay về trang 1 */
  const handlePageSizeChange = (size: number) => {
    setPageSemesterStudentSize(size)
    setCurrentSemesterStudentPage(1)
  }

  /** Xoá data + bộ lọc khi đóng modal để lần mở sau (học kỳ khác) không thấy data cũ */
  const resetState = () => {
    setSemesterStudentDataList(undefined)
    setSearch('')
    setCurrentSemesterStudentPage(1)
  }

  return {
    semesterStudentDataList,
    loading,
    currentSemesterStudentPage,
    pageSemesterStudentSize,
    setCurrentSemesterStudentPage,
    setPageSemesterStudentSize: handlePageSizeChange,
    search,
    setSearch: handleSearchChange,
    refresh,
    resetState,
  }
}
