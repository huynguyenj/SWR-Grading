import { useAuthStore } from '@/features/authentication/store/auth-store'
import type { ExamSessionType } from '@/features/manager/examination_session/types/exam_session_type'
import useApiCall from '@/hooks/useApiCall'
import type { PaginationType } from '@/types/pagination.type'
import { useEffect, useState } from 'react'

export default function useGetStudentExamSession() {
  const { execute, loading } = useApiCall<PaginationType<ExamSessionType>>()
  const [examinationSessionDataList, setExaminationSessionDataList] = useState<PaginationType<ExamSessionType>>()
  const [currentExaminationSessionPage, setCurrentExaminationSessionPage] = useState(1)
  const [pageExaminationSessionSize, setPageExaminationSessionSize] = useState(10)
  const [refreshKey, setRefreshKey] = useState(0)
  const studentId = useAuthStore(state => state.userId)
  useEffect(() => {
    const getExaminationList = async () => {
      const data = await execute({
        apiUrl: `students/${studentId}/examination-sessions?Page=${currentExaminationSessionPage}&PageSize=${pageExaminationSessionSize}`,
        method: 'get',
        type: 'private',
      })
      setExaminationSessionDataList(data.data)
    }
    getExaminationList()
  }, [currentExaminationSessionPage, pageExaminationSessionSize, refreshKey])

  const refresh = () => {
    setRefreshKey((prev) => prev + 1)
  }

  return {
    examinationSessionDataList,
    loading,
    currentExaminationSessionPage,
    pageExaminationSessionSize,
    setCurrentExaminationSessionPage,
    setPageExaminationSessionSize,
    refresh,
  }
}