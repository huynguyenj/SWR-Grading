import useApiCall from '@/hooks/useApiCall'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import z from 'zod'

export const MAX_GIVEN_FILE_SIZE = 10 * 1024 * 1024

const createGivenFileSchema = z.object({
  File: z
    .instanceof(File, { error: 'File không được để trống' })
    .refine((file) => /\.docx$/i.test(file.name), 'Chỉ nhận file .docx')
    .refine((file) => file.size <= MAX_GIVEN_FILE_SIZE, 'File lớn hơn 10 MB'),
  DisplayName: z.string().max(255, 'Tên hiển thị tối đa 255 ký tự').optional(),
})

export type CreateGivenFileType = z.infer<typeof createGivenFileSchema>

export default function useCreateGivenFile({ onRefresh }: { onRefresh?: () => void }) {
  const { execute, loading } = useApiCall()

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<CreateGivenFileType>({
    resolver: zodResolver(createGivenFileSchema),
    defaultValues: {
      DisplayName: '',
    },
  })

  /** Trả về true nếu tải lên thành công */
  const onSubmit = async (values: CreateGivenFileType): Promise<boolean> => {
    const formData = new FormData()
    formData.append('file', values.File)

    const displayName = values.DisplayName?.trim()
    if (displayName) formData.append('displayName', displayName)

    const response = await execute({
      apiUrl: 'given-files',
      method: 'post',
      type: 'private',
      body: formData,
    })

    if (response.error) {
      toast.error(response.error.message)
      return false
    }

    onRefresh?.()
    toast.success('Đã tải lên phiên bản mới')
    return true
  }

  return {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    errors,
    loading,
    onSubmit,
    // input file không dùng register() được -> set thủ công
    setFile: (file: File | null) => setValue('File', file as File, { shouldValidate: true }),
  }
}