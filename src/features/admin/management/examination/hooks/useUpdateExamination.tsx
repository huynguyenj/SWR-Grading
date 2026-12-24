import useApiCall from '@/hooks/useApiCall'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import z from 'zod'

const examinationSchema = z
  .object({
    name: z.string().min(1, 'Tên bài thi không được để trống'),

    startDate: z.string().min(1, 'Ngày bắt đầu không được để trống'),

    endDate: z.string().min(1, 'Ngày kết thúc không được để trống'),

    semesterId: z.string().min(1, 'Vui lòng chọn học kỳ'),

    examinationType: z.string(),

    status: z.string(),
  })
  // Ngày dạng "YYYY-MM-DD" => so sánh chuỗi là đúng thứ tự thời gian
  .refine((values) => !values.startDate || !values.endDate || values.endDate >= values.startDate, {
    error: 'Ngày kết thúc phải sau hoặc bằng ngày bắt đầu',
    path: ['endDate'],
  })

export type UpdateExaminationInput = z.input<typeof examinationSchema>
export type UpdateExaminationType = z.output<typeof examinationSchema>

export default function useUpdateExamination({ onRefresh, updateSelectedExaminationId }: { onRefresh: () => void, updateSelectedExaminationId?: string }) {
  const { execute, loading } = useApiCall()

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<UpdateExaminationInput, unknown, UpdateExaminationType>({
    resolver: zodResolver(examinationSchema),
    defaultValues: {
      name: '',
      startDate: '',
      endDate: '',
      semesterId: '',
    },
  })
  
  const onSubmit = async (updateExaminationForm: UpdateExaminationType): Promise<boolean> => {
    console.log(updateSelectedExaminationId);
    
    if (!updateSelectedExaminationId) return false
    const body = {
      name: updateExaminationForm.name,
      examinationType: Number(updateExaminationForm.examinationType),
      startDate: updateExaminationForm.startDate,
      endDate: updateExaminationForm.endDate,
      status: Number(updateExaminationForm.status),
      semesterId: updateExaminationForm.semesterId,
    }

    const data = await execute({
      apiUrl: `/examinations/${updateSelectedExaminationId}`,
      method: 'put',
      type: 'private',
      body,
    })

    if (data.error) {
      toast.error(data.error.message)
      return false
    }

    onRefresh()
    toast.success('Cập nhật kì thi thành công')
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
  }
}