import useApiCall from '@/hooks/useApiCall'
import type { ApiErrorResponseType } from '@/types/api.type'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import z from 'zod'
import type { ImportExamSessionStudentResultType } from '../types/exam_session'

const importStudentSchema = z.object({
  File: z
    .instanceof(File, { error: 'File không được để trống' })
    .refine((file) => /\.xlsx$/i.test(file.name), {
      error: 'Chỉ chấp nhận file Excel (.xlsx)',
    }),
})

export type ImportExamSessionStudentType = z.infer<typeof importStudentSchema>

export default function useImportExamSessionStudents({
  examinationSessionId,
  onRefresh,
}: {
  examinationSessionId?: string
  onRefresh?: () => void
}) {
  const { execute, loading } = useApiCall()
  // Kết quả import khi backend trả lỗi theo từng dòng (IMPORT_COMPLETED_WITH_ERRORS)
  const [importResult, setImportResult] = useState<ImportExamSessionStudentResultType | null>(null)

  const {
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ImportExamSessionStudentType>({
    resolver: zodResolver(importStudentSchema),
  })

  /** Trả về true nếu import thành công */
  const onSubmit = async (values: ImportExamSessionStudentType): Promise<boolean> => {
    if (!examinationSessionId) return false

    const formData = new FormData()
    formData.append('File', values.File)
    setImportResult(null)

    const response = await execute({
      apiUrl: `examination-sessions/${examinationSessionId}/students/import-excel`,
      method: 'post',
      type: 'private',
      body: formData,
    })

    if (response.error) {
      // useApiCall trả về body lỗi của backend -> data chứa danh sách dòng bị lỗi
      const result = (response.error as ApiErrorResponseType<ImportExamSessionStudentResultType>).data
      if (result?.errors?.length) {
        setImportResult(result)
        // Một phần đã import thành công -> làm mới danh sách
        if (result.importedCount > 0) onRefresh?.()
      }
      toast.error(response.error.message || 'Import danh sách sinh viên thất bại')
      return false
    }

    onRefresh?.()
    toast.success('Import danh sách sinh viên thành công')
    return true
  }

  return {
    handleSubmit,
    watch,
    reset: () => {
      reset()
      setImportResult(null)
    },
    errors,
    loading,
    onSubmit,
    importResult,
    // input file không dùng register() được -> set thủ công
    setFile: (file: File | null) => {
      // Chọn file khác thì ẩn lỗi của lần upload trước
      setImportResult(null)
      setValue('File', file as File, { shouldValidate: true })
    },
  }
}
