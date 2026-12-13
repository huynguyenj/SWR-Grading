// Indexed by the backend ExaminationType enum.
export const EXAM_TYPES = ['RE', 'PE', '3W', 'RE_3W']

export const NOT_STARTED = 0
export const FINISHED_STATUSES = [2, 3, 4] // Closed, Completed, Cancelled

// Lift on hover, only for the buttons of this feature.
export const LIFT_CLASS =
  'transition hover:-translate-y-px hover:shadow-sm active:translate-y-0'

// yyyy-MM-dd in Vietnam, comparable with the dates the API sends.
export const todayInVietnam = () =>
  new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' })

export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('vi-VN')

export const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })