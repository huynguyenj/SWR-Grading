import useApiCall from '@/hooks/useApiCall'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import z from 'zod'

export const MAX_FAILING_RUBRIC_FILE_SIZE = 10 * 1024 * 1024

// Dùng chung cho tạo mới và cập nhật (cập nhật cũng bắt buộc chọn file mới)
export const failingRubricSchema = z.object({
  File: z
    .instanceof(File, { error: 'Vui lòng chọn file Excel' })
    .refine((file) => /\.(xlsx|xls)$/i.test(file.name), 'Chỉ hỗ trợ file Excel (.xlsx, .xls)')
    .refine((file) => file.size <= MAX_FAILING_RUBRIC_FILE_SIZE, 'File lớn hơn 10 MB'),
  fileDescription: z.string().max(500, 'Mô tả tối đa 500 ký tự').optional(),
})

export type FailingRubricFormType = z.infer<typeof failingRubricSchema>

export function toFailingRubricFormData(values: FailingRubricFormType) {
  const formData = new FormData()
  formData.append('file', values.File)
  const description = values.fileDescription?.trim()
  if (description) formData.append('fileDescription', description)
  return formData
}

export default function useCreateFailingRubric({ onRefresh }: { onRefresh?: () => void }) {
  const { execute, loading } = useApiCall()

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FailingRubricFormType>({
    resolver: zodResolver(failingRubricSchema),
    defaultValues: { fileDescription: '' },
  })

  /** Trả về true nếu tải lên thành công */
  const onSubmit = async (values: FailingRubricFormType): Promise<boolean> => {
    const response = await execute({
      apiUrl: 'failing-rubrics',
      method: 'post',
      type: 'private',
      body: toFailingRubricFormData(values),
    })

    if (response.error) {
      toast.error(response.error.message || 'Tải lên tiêu chí thất bại')
      return false
    }

    onRefresh?.()
    toast.success('Tải lên tiêu chí thành công')
    return true
  }

  return {
    register,
    handleSubmit,
    watch,
    reset,
    errors,
    loading,
    onSubmit,
    // input file không dùng register() được -> set thủ công
    setFile: (file: File | null) => setValue('File', file as File, { shouldValidate: true }),
  }
}
