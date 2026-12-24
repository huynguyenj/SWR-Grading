import { useState } from 'react'
import { FiBookOpen, FiFileText, FiLayers, FiUpload, FiUsers } from 'react-icons/fi'
import Modal from '@/components/ui/modal'
import Button from '@/components/ui/button'
import { formatDate } from '@/utils/format'
import type { ExamSessionType } from '@/features/manager/examination_session/types/exam_session_type'
import ExaminationSessionStatusBadge from './ExaminationSessionStatusBadge'
import ImportExamSessionStudentModal from './ImportExamSessionStudentModal'
import ExamSessionSubmissionSection from './ExamSessionSubmissionSection'
import useGetExamSessionSubmissionStatus from '../hooks/useGetExamSessionSubmissionStatus'

interface ExaminerExamSessionDetailModalProps {
  session?: ExamSessionType
  isOpen: boolean
  onClose: () => void
  onRefresh?: () => void
}

interface InfoItemProps {
  label: string
  value?: string | number
}

function InfoItem({ label, value }: InfoItemProps) {
  return (
    <div className="min-w-0">
      <p className="text-xs text-text-muted">{label}</p>
      <p className="mt-1 break-words text-sm font-medium text-text-primary">
        {value ?? 'Chưa có thông tin'}
      </p>
    </div>
  )
}

function SectionTitle({ icon: Icon, title }: { icon: typeof FiFileText; title: string }) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="h-5 w-5 text-brand-orange" />
      <h3 className="font-semibold text-text-primary">{title}</h3>
    </div>
  )
}

const gridClass =
  'grid grid-cols-1 gap-4 rounded-lg border border-border-default bg-bg-surface p-4 sm:grid-cols-2 lg:grid-cols-3'

/** Chi tiết đợt thi cho Examiner — có thêm upload danh sách sinh viên bằng Excel */
export default function ExaminerExamSessionDetailModal({
  session,
  isOpen,
  onClose,
  onRefresh,
}: ExaminerExamSessionDetailModalProps) {
  const [importModalOpen, setImportModalOpen] = useState(false)
  const studentCount = session?.students?.length ?? 0

  // Chỉ gọi API khi modal đang mở
  const {
    submissionStatus,
    loading: submissionLoading,
    refresh: refreshSubmissionStatus,
  } = useGetExamSessionSubmissionStatus({
    examinationSessionId: isOpen ? (session?.examinationSessionId ?? '') : '',
  })

  // Import sinh viên xong -> làm mới cả danh sách trang và thống kê nộp bài
  const handleImportRefresh = () => {
    onRefresh?.()
    refreshSubmissionStatus()
  }

  return (
    <>
      {/* Khi đang mở modal upload, bấm Esc chỉ đóng modal upload chứ không đóng modal chi tiết */}
      <Modal
        open={isOpen}
        onClose={importModalOpen ? () => setImportModalOpen(false) : onClose}
        title="Chi tiết đợt thi"
        maxWidth="2xl"
      >
        {!session ? null : (
          <div className="max-h-[75vh] space-y-6 overflow-y-auto p-5">
            {/* Examination session */}
            <section className="space-y-3">
              <SectionTitle icon={FiFileText} title="Thông tin đợt thi" />
              <div className={gridClass}>
                <InfoItem label="Mã đợt thi" value={session.examinationCode} />
                <InfoItem label="Ngày thi" value={formatDate(session.startDate)} />
                <InfoItem label="Giờ bắt đầu" value={session.startTime} />
                <InfoItem label="Tổng bài nộp" value={session.totalSubmission} />
                <InfoItem label="Số lượng sinh viên" value={studentCount} />
                <div className="min-w-0">
                  <p className="text-xs text-text-muted">Trạng thái</p>
                  <div className="mt-1 text-sm font-medium text-text-primary">
                    {session.status != null && (
                      <ExaminationSessionStatusBadge sessionStatus={session.status} />
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Examination */}
            <section className="space-y-3">
              <SectionTitle icon={FiBookOpen} title="Thông tin kỳ thi" />
              <div className={gridClass}>
                <InfoItem label="Tên kỳ thi" value={session.examination?.name} />
                <InfoItem
                  label="Ngày bắt đầu"
                  value={session.examination?.startDate ? formatDate(session.examination.startDate) : undefined}
                />
                <InfoItem
                  label="Ngày kết thúc"
                  value={session.examination?.endDate ? formatDate(session.examination.endDate) : undefined}
                />
              </div>
            </section>

            {/* Semester */}
            <section className="space-y-3">
              <SectionTitle icon={FiLayers} title="Thông tin học kỳ" />
              <div className={gridClass}>
                <InfoItem label="Tên học kỳ" value={session.semester?.name} />
                <InfoItem label="Mã học kỳ" value={session.semester?.semesterCode} />
                <InfoItem
                  label="Ngày bắt đầu"
                  value={session.semester?.startDate ? formatDate(session.semester.startDate) : undefined}
                />
                <InfoItem
                  label="Ngày kết thúc"
                  value={session.semester?.endDate ? formatDate(session.semester.endDate) : undefined}
                />
              </div>
            </section>

            {/* Students */}
            <section className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <SectionTitle icon={FiUsers} title="Danh sách sinh viên" />

                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-brand-orange/10 px-2.5 py-1 text-xs font-medium text-brand-orange">
                    {studentCount} sinh viên
                  </span>
                  <Button
                    variant="brand"
                    size="sm"
                    onClick={() => setImportModalOpen(true)}
                    title="Upload danh sách sinh viên"
                  >
                    <FiUpload className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="overflow-x-auto rounded-lg border border-border-default">
                <table className="w-full min-w-[600px] text-sm">
                  <thead>
                    <tr className="border-b border-border-default bg-bg-muted/50 text-left">
                      <th className="px-4 py-3 font-medium text-text-secondary">STT</th>
                      <th className="px-4 py-3 font-medium text-text-secondary">Mã sinh viên</th>
                      <th className="px-4 py-3 font-medium text-text-secondary">Họ và tên</th>
                      <th className="px-4 py-3 font-medium text-text-secondary">Email</th>
                    </tr>
                  </thead>

                  <tbody>
                    {session.students?.length ? (
                      session.students.map((student, index) => (
                        <tr
                          key={student.studentId}
                          className="border-b border-border-default last:border-0 hover:bg-bg-muted/30"
                        >
                          <td className="px-4 py-3 text-text-muted">{index + 1}</td>
                          <td className="px-4 py-3 font-medium text-text-primary">{student.studentCode}</td>
                          <td className="px-4 py-3 text-text-primary">{student.fullName}</td>
                          <td className="px-4 py-3 text-text-secondary">{student.email}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="px-4 py-10 text-center text-sm text-text-muted">
                          Chưa có sinh viên trong đợt thi này.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Submissions: đã nộp + còn thiếu */}
            <ExamSessionSubmissionSection submissionStatus={submissionStatus} loading={submissionLoading} />
          </div>
        )}
      </Modal>

      {/* Modal upload danh sách sinh viên — render ngoài để chồng lên modal chi tiết */}
      <ImportExamSessionStudentModal
        open={isOpen && importModalOpen}
        onClose={() => setImportModalOpen(false)}
        onRefresh={handleImportRefresh}
        examinationSessionId={session?.examinationSessionId}
      />
    </>
  )
}
