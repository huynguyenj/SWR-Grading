import useApiCall from "@/hooks/useApiCall"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "react-toastify"
import z from "zod"

const semesterSchema = z.object({
   semesterCode: z.string().min(1, 'Mã học kì không được để trống'),
   name: z.string().min(1, 'Tên học kì không được để trống'),
   startDate: z.coerce.date(),
   endDate: z.coerce.date(),
   status: z.string({ error: 'Vui lòng chọn trạng thái' })
}).refine((data) => data.endDate > data.startDate, {
      error: 'Ngày kết thúc phải lớn hơn ngày bắt đầu',
      path: ['endDate']
})
type UpdateSemesterInput = z.input<typeof semesterSchema>
type UpdateSemesterType = z.output<typeof semesterSchema>

export default function useUpdateSemester({ onRefresh }: { onRefresh: () => void }) {
  const { execute, loading } = useApiCall()
  const { register, handleSubmit, formState: { errors }, reset, control } = useForm<UpdateSemesterInput, unknown, UpdateSemesterType>({ resolver: zodResolver(semesterSchema) })
  const [selectedSemesterId, setSelectedSemesterId] = useState('')  
  /** Trả về true nếu cập nhật thành công */
  const onSubmit = async (updateSemesterForm: UpdateSemesterType): Promise<boolean> => {
      const body = {
            semesterCode: updateSemesterForm.semesterCode,
            name: updateSemesterForm.name,
            startDate: updateSemesterForm.startDate.toISOString().split('T')[0],
            endDate: updateSemesterForm.endDate.toISOString().split('T')[0],
            status: Number(updateSemesterForm.status)
      }
      const response = await execute({
            apiUrl: `/semesters/${selectedSemesterId}`,
            method: 'put',
            type: 'private',
            body: body
      })
      if (response.error) {
            toast.error(response.error.message)
            return false
      }
      onRefresh()
      toast.success('Cập nhật học kì thành công')
      return true
  }
  return { updateRegister: register, handleSubmit, errors, loading, onSubmit, reset, control, setSelectedSemesterId }
}
