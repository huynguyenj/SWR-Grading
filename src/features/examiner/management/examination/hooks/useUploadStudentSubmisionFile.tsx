import useApiCall from '@/hooks/useApiCall'
import type { ApiErrorResponseType } from '@/types/api.type'
import { useState } from 'react'
import { toast } from 'react-toastify'
import type { SubmissionUploadErrorType } from '../types/exam_session'

export default function useUploadStudentSubmissionFile({ examinationSessionId }: { examinationSessionId: string }) {
  const { execute, loading } = useApiCall()
  // Lỗi theo từng file/sinh viên khi upload (errors có thể null)
  const [uploadErrors, setUploadErrors] = useState<SubmissionUploadErrorType[]>([])

  const handleUploadStudentSubmissionFiles = async (files: File[]) => {
    const formData = new FormData()
    files.forEach((file) => formData.append('files', file))
    setUploadErrors([])

    const response = await execute({
      apiUrl: `submissions/upload?examinationSessionId=${examinationSessionId}`,
      method: 'post',
      type: 'private',
      body: formData,
    })
    if (response.error) {
      const errorBody = response.error as ApiErrorResponseType<null, SubmissionUploadErrorType>
      setUploadErrors(errorBody.errors ?? [])
      toast.error(response.error.message)
      return false
    }
    toast.success('Upload bài nộp thành công')
    return true
  }

  return { handleUploadStudentSubmissionFiles, loading, uploadErrors, clearUploadErrors: () => setUploadErrors([]) }
}
