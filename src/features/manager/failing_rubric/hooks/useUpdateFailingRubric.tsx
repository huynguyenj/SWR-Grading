import useApiCall from '@/hooks/useApiCall'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import {
  failingRubricSchema,
  toFailingRubricFormData,
  type FailingRubricFormType,
} from './useCreateFailingRubric'

export default function useUpdateFailingRubric({
  onRefresh,
  failingRubricId,
}: {
  onRefresh?: () => void
  failingRubricId?: string
}) {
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

  /** Trả về true nếu cập nhật thành công */
  const onSubmit = async (values: FailingRubricFormType): Promise<boolean> => {
    if (!failingRubricId) return false

    const response = await execute({
      apiUrl: `failing-rubrics/${failingRubricId}`,
      method: 'put',
      type: 'private',
      body: toFailingRubricFormData(values),
    })

    if (response.error) {
      toast.error(response.error.message || 'Cập nhật tiêu chí thất bại')
      return false
    }

    onRefresh?.()
    toast.success('Cập nhật tiêu chí thành công')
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
    setFile: (file: File | null) => setValue('File', file as File, { shouldValidate: true }),
  }
}
