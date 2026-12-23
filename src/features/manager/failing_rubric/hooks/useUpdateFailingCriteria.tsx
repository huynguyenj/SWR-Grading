import useApiCall from '@/hooks/useApiCall'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import z from 'zod'

const failingCriteriaSchema = z.object({
  code: z.string().trim().min(1, 'Mã tiêu chí không được để trống'),
  area: z.string().trim().min(1, 'Lĩnh vực không được để trống'),
  failingDescription: z.string().trim().min(1, 'Mô tả không được để trống'),
  consequence: z.string().trim().min(1, 'Hậu quả không được để trống'),
})

export type UpdateFailingCriteriaType = z.infer<typeof failingCriteriaSchema>

export default function useUpdateFailingCriteria({
  failingCriteriaId,
  onRefresh,
}: {
  failingCriteriaId: string
  onRefresh?: () => void
}) {
  const { execute, loading } = useApiCall()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateFailingCriteriaType>({
    resolver: zodResolver(failingCriteriaSchema),
  })

  /** Trả về true nếu cập nhật thành công */
  const onSubmit = async (values: UpdateFailingCriteriaType): Promise<boolean> => {
    const response = await execute({
      apiUrl: `failing-rubrics/criteria/${failingCriteriaId}`,
      method: 'put',
      type: 'private',
      body: values,
    })

    if (response.error) {
      toast.error(response.error.message || 'Cập nhật tiêu chí thất bại')
      return false
    }

    onRefresh?.()
    toast.success('Cập nhật tiêu chí thành công')
    return true
  }

  return { register, handleSubmit, reset, errors, loading, onSubmit }
}
