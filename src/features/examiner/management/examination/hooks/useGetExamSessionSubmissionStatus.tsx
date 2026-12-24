import useApiCall from '@/hooks/useApiCall'
import { useEffect, useState } from 'react'
import type { ExamSessionSubmissionStatusType } from '../types/exam_session'

interface SubmissionStatusResult {
  id: string
  data?: ExamSessionSubmissionStatusType
}

/** Danh sách sinh viên đã nộp / còn thiếu bài nộp của đợt thi. Bỏ qua khi id rỗng. */
export default function useGetExamSessionSubmissionStatus({
  examinationSessionId,
}: {
  examinationSessionId: string
}) {
  const { execute, loading } = useApiCall<ExamSessionSubmissionStatusType>()
  const [result, setResult] = useState<SubmissionStatusResult>()
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    if (!examinationSessionId) return

    // Bỏ qua response cũ khi id đã đổi / component unmount
    let ignore = false

    const getSubmissionStatus = async () => {
      const response = await execute({
        apiUrl: `examination-sessions/${examinationSessionId}/missing-submissions`,
        method: 'get',
        type: 'private',
      })

      if (!ignore) {
        setResult({ id: examinationSessionId, data: response.data ?? undefined })
      }
    }

    getSubmissionStatus()

    return () => {
      ignore = true
    }
  }, [examinationSessionId, refreshKey])

  // Chỉ dùng data đúng với đợt thi hiện tại
  const submissionStatus = result?.id === examinationSessionId ? result.data : undefined
  const isFetching = !!examinationSessionId && result?.id !== examinationSessionId

  const refresh = () => setRefreshKey((prev) => prev + 1)

  return { submissionStatus, loading: loading || isFetching, refresh }
}
