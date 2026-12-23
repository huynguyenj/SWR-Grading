import useApiCall from '@/hooks/useApiCall'
// TODO: Bỏ comment khi API GET failing-rubrics hỗ trợ Search
// import useDebounce from '@/hooks/useDebounce'
import type { PaginationType } from '@/types/pagination.type'
import type { FailingRubricType } from '../types/failing_rubric.type'
import { useEffect, useState } from 'react'

export default function useGetFailingRubricList() {
  const { execute, loading } = useApiCall<PaginationType<FailingRubricType>>()
  const [failingRubricDataList, setFailingRubricDataList] = useState<PaginationType<FailingRubricType>>()
  const [currentFailingRubricPage, setCurrentFailingRubricPage] = useState(1)
  const [pageFailingRubricSize, setPageFailingRubricSize] = useState(10)
  // TODO: Bỏ comment khi API GET failing-rubrics hỗ trợ Search
  // const [search, setSearch] = useState('')
  // const debouncedSearch = useDebounce(search, 500)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const getFailingRubricList = async () => {
      const params = new URLSearchParams({
        Page: String(currentFailingRubricPage),
        PageSize: String(pageFailingRubricSize),
      })
      // TODO: Bỏ comment khi API GET failing-rubrics hỗ trợ Search
      // if (debouncedSearch.trim()) params.set('Search', debouncedSearch.trim())

      const response = await execute({
        apiUrl: `failing-rubrics?${params.toString()}`,
        method: 'get',
        type: 'private',
      })
      setFailingRubricDataList(response.data)
    }
    getFailingRubricList()
    // TODO: Thêm debouncedSearch vào deps khi bật Search
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentFailingRubricPage, pageFailingRubricSize, refreshKey])

  // TODO: Bỏ comment khi API GET failing-rubrics hỗ trợ Search
  // /** Đổi từ khoá tìm kiếm => quay về trang 1 */
  // const handleSearchChange = (value: string) => {
  //   setSearch(value)
  //   setCurrentFailingRubricPage(1)
  // }

  /** Đổi số dòng/trang => quay về trang 1 */
  const handlePageSizeChange = (size: number) => {
    setPageFailingRubricSize(size)
    setCurrentFailingRubricPage(1)
  }

  const refresh = () => {
    setRefreshKey((prev) => prev + 1)
  }

  return {
    failingRubricDataList,
    loading,
    currentFailingRubricPage,
    pageFailingRubricSize,
    setCurrentFailingRubricPage,
    setPageFailingRubricSize: handlePageSizeChange,
    // TODO: Bỏ comment khi API GET failing-rubrics hỗ trợ Search
    // search,
    // setSearch: handleSearchChange,
    refresh,
  }
}
