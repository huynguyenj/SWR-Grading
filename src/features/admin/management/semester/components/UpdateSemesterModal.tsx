import Modal from '@/components/ui/modal'
import Button from '@/components/ui/button'
import Input from '@/components/ui/input'
import useUpdateSemester from '../hooks/useUpdateSemester'
import type { SemesterStatus, SemesterType } from '../types/semester'
import { useEffect } from 'react'
import { Controller } from 'react-hook-form'

interface UpdateSemesterModalProps {
  open: boolean
  onClose: () => void
  onRefresh: () => void
  semester?: SemesterType
}

const statusOptions: { value: SemesterStatus | 'all'; label: string }[] = [
  { value: 0, label: 'Sắp diễn ra' },
  { value: 1, label: 'Đang hoạt động' },
  { value: 2, label: 'Đã kết thúc' },
]


export default function UpdateSemesterModal({
  open,
  onClose,
  onRefresh,
  semester
}: UpdateSemesterModalProps) {
  const { handleSubmit, onSubmit, updateRegister, errors, reset, control, setSelectedSemesterId, loading } = useUpdateSemester({ onRefresh: onRefresh })

  useEffect(() => {
    if (!open) return

    if (semester) {
      reset({
        name: semester.name,
        semesterCode: semester.semesterCode,
        // input type="date" chỉ nhận dạng YYYY-MM-DD
        startDate: semester.startDate?.slice(0, 10),
        endDate: semester.endDate?.slice(0, 10),
        // Nạp sẵn trạng thái hiện tại, nếu thiếu zod sẽ chặn submit
        status: String(semester.status)
      })
      setSelectedSemesterId(semester.semesterId)
    }
  }, [open, semester])

  if (!open) return null

  const handleFormSubmit = async (data: Parameters<typeof onSubmit>[0]) => {
    const success = await onSubmit(data)
    if (success) onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Cập nhật học kỳ">
      <form onSubmit={handleSubmit(handleFormSubmit)} className="px-5 py-4 space-y-4">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-1.5">
            Tên học kỳ
          </label>
          <Input
            {...updateRegister('name')}
            size='basic'
            placeholder="VD: Học kỳ Fall 2026"
            error={errors.name?.message}
          />
        </div>
 
        <div>
          <label className="block text-sm font-medium text-text-primary mb-1.5">
            Mã học kỳ
          </label>
          <Input
            {...updateRegister('semesterCode')}
            size='basic'
            placeholder="VD: FA26"
            error={errors?.semesterCode?.message}
          />
        </div>
 
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">
              Ngày bắt đầu
            </label>
            <input
              {...updateRegister('startDate')}
              type="date"
              className="w-full rounded-md border border-border-default bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/15"
            />
            {errors.startDate && (
              <span className="text-xs text-danger">Ngày bắt đầu không hợp lệ</span>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">
              Ngày kết thúc
            </label>
            <input
              {...updateRegister('endDate')}
              type="date"
              className="w-full rounded-md border border-border-default bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/15"
            />
            {errors.endDate && (
              <span className="text-xs text-danger">
                {errors.endDate.type === 'invalid_type' ? 'Ngày kết thúc không hợp lệ' : errors.endDate.message}
              </span>
            )}
          </div>
        </div>
            {/* Status filter */}
        <label className="block text-sm font-medium text-text-primary mb-1.5">
              Trạng thái
        </label>
        <Controller
            control={control}
            name='status'
            render={({ field }) => (
            <select
                  value={field.value ?? ''}
                  onChange={field.onChange}
                  className="rounded-md border border-border-default bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/15"
            >
                  {statusOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                              {opt.label}
                        </option>
            ))}
            </select>
            )}
        />
        {errors.status && (
          <span className="block text-xs text-danger">{errors.status.message}</span>
        )}
        <div className="flex items-center justify-end gap-2 pt-2">
          <Button
            type="button"
            variant='basic'
            onClick={onClose}
          >
            Hủy
          </Button>
          <Button
            type="submit"
            variant='default'
            className='disabled:bg-bg-muted text-text-primary'
            disabled={loading}
          >
            {loading ? 'Đang cập nhật...' : 'Cập nhật'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}