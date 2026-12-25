import type { ReactNode } from 'react'
import { FiCalendar, FiSearch, FiUsers } from 'react-icons/fi'
import Modal from '@/components/ui/modal'
import Input from '@/components/ui/input'
import Pagination from '@/components/ui/pagination'
import { formatDate } from '@/utils/format'
import type { SemesterType } from '../types/semester'
import useGetSemesterStudents from '../hooks/useGetSemesterStudents'
import SemesterStatusBadge from './SemesterBadge'
import SemesterStudentTable from './SemesterStudentTable'

interface SemesterDetailModalProps {
  open: boolean
  onClose: () => void
  semester?: SemesterType
}

function InfoItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="text-xs text-text-muted">{label}</p>
      <div className="mt-1 text-sm font-medium text-text-primary">{children}</div>
    </div>
  )
}

/** Thông tin học kỳ + danh sách sinh viên (phân trang, tìm kiếm) */
export default function SemesterDetailModal({ open, onClose, semester }: SemesterDetailModalProps) {
  const {
    semesterStudentDataList,
    loading,
    currentSemesterStudentPage,
    pageSemesterStudentSize,
    setCurrentSemesterStudentPage,
    setPageSemesterStudentSize,
    search,
    setSearch,
    resetState,
  } = useGetSemesterStudents({ semesterId: open ? (semester?.semesterId ?? '') : '' })

  const handleClose = () => {
    resetState()
    onClose()
  }

  if (!open || !semester) return null

  return (
    <Modal open={open} onClose={handleClose} title="Chi tiết học kỳ" maxWidth="2xl">
      <div className="space-y-6 px-5 py-4">
        {/* Thông tin học kỳ */}
        <section className="grid grid-cols-1 gap-4 rounded-lg border border-border-default bg-bg-surface p-4 sm:grid-cols-2">
          <InfoItem label="Tên học kỳ">{semester.name}</InfoItem>
          <InfoItem label="Mã học kỳ">{semester.semesterCode}</InfoItem>
          <InfoItem label="Thời gian">
            <span className="flex items-center gap-1.5">
              <FiCalendar className="h-3.5 w-3.5 text-text-muted" />
              {formatDate(semester.startDate)} – {formatDate(semester.endDate)}
            </span>
          </InfoItem>
          <InfoItem label="Trạng thái">
            <SemesterStatusBadge status={semester.status} />
          </InfoItem>
        </section>

        {/* Danh sách sinh viên */}
        <section className="space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <FiUsers className="h-5 w-5 text-brand-orange" />
              <h3 className="font-semibold text-text-primary">Danh sách sinh viên</h3>
              <span className="rounded-full bg-brand-orange/10 px-2.5 py-1 text-xs font-medium text-brand-orange">
                {semesterStudentDataList?.totalCount ?? 0} sinh viên
              </span>
            </div>

            <div className="sm:w-64">
              <Input
                icon={FiSearch}
                placeholder="Tìm theo mã, tên sinh viên..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <SemesterStudentTable
            students={semesterStudentDataList?.items}
            loading={loading}
            startIndex={(currentSemesterStudentPage - 1) * pageSemesterStudentSize + 1}
          />

          {semesterStudentDataList && semesterStudentDataList.totalCount > 0 && (
            <Pagination
              currentPage={currentSemesterStudentPage}
              totalPages={semesterStudentDataList.totalPages}
              onPageChange={setCurrentSemesterStudentPage}
              pageSize={pageSemesterStudentSize}
              onPageSizeChange={setPageSemesterStudentSize}
              totalItems={semesterStudentDataList.totalCount}
            />
          )}
        </section>
      </div>
    </Modal>
  )
}
