
import useApiCall from '@/hooks/useApiCall'
import type { ApiResponseType } from '@/types/api.type'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import z from 'zod'
import type { ImportStudentResultType } from '../types/semester'

const uploadStudentFileSchema = z.object({
  File: z
    .instanceof(File, {
      error: 'Vui lòng chọn file Excel',
    })
    .refine(
      (file) => /\.(xlsx|xls)$/i.test(file.name),
      'Chỉ hỗ trợ file Excel (.xlsx, .xls)',
    ),
})

export type UploadStudentFileInput = z.input<
  typeof uploadStudentFileSchema
>

export type UploadStudentFileType = z.output<
  typeof uploadStudentFileSchema
>

export default function useUploadStudentFile({
  semesterId,
  onRefresh,
}: {
  semesterId: string
  onRefresh?: () => void
}) {
  const { execute, loading } = useApiCall()
  // Kết quả import khi backend trả lỗi theo từng dòng (IMPORT_COMPLETED_WITH_ERRORS)
  const [importResult, setImportResult] = useState<ImportStudentResultType | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<UploadStudentFileInput, unknown, UploadStudentFileType>({
    resolver: zodResolver(uploadStudentFileSchema),
    defaultValues: {
      File: undefined,
    },
  })

  const onSubmit = async (
    values: UploadStudentFileType,
  ): Promise<boolean> => {
    const formData = new FormData()
    formData.append('File', values.File)
    setImportResult(null)

    const response = await execute({
      apiUrl: `semesters/${semesterId}/students/import-excel`,
      method: 'post',
      type: 'private',
      body: formData,
    })

    if (response.error) {
      // useApiCall trả về body lỗi của backend -> data chứa danh sách dòng bị lỗi
      const result = (response.error as ApiResponseType<ImportStudentResultType | null> | undefined)?.data
      if (result?.errors?.length) {
        setImportResult(result)
        // Một phần đã import thành công -> làm mới danh sách
        if (result.successCount > 0) onRefresh?.()
      }
      toast.error(response.error.message || 'Upload sinh viên - giảng viên thất bại')
      return false
    }

    toast.success('Upload danh sách sinh viên thành công')
    onRefresh?.()
    reset()

    return true
  }

  return {
    register,
    handleSubmit,
    watch,
    setValue,
    reset: () => {
      reset()
      setImportResult(null)
    },
    errors,
    loading,
    onSubmit,
    importResult,
    setFile: (file: File | null) => {
      // Chọn file khác thì ẩn lỗi của lần upload trước
      setImportResult(null)
      setValue('File', file as File, {
        shouldValidate: true,
        shouldDirty: true,
      })
    },
  }
}
