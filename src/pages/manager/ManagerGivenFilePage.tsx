import { useState } from 'react'
import { FiFileText, FiLock, FiUploadCloud } from 'react-icons/fi'
import Badge from '@/components/ui/badge'
import Button from '@/components/ui/button'
import Loading_Circle from '@/components/ui/loading_circle'
import Tabs from '@/components/ui/tabs'
import { EXAMINATION_STATUS_LABEL } from '@/features/admin/management/examination/types/examination.type'
import ChangeExaminationGivenFileModal from '@/features/manager/given_file/components/ChangeExaminationGivenFileModal'
import ConfirmSetCurrentModal from '@/features/manager/given_file/components/ConfirmSetCurrentModal'
import CurrentGivenFileCard from '@/features/manager/given_file/components/CurrentGivenFileCard'
import ErrorBox from '@/features/manager/given_file/components/ErrorBox'
import GivenFileEffectNotice from '@/features/manager/given_file/components/GivenFileEffectNotice'
import GivenFilePreviewModal from '@/features/manager/given_file/components/GivenFilePreviewModal'
import SortableTable, { type Column } from '@/features/manager/given_file/components/SortableTable'
import UploadGivenFileModal from '@/features/manager/given_file/components/UploadGivenFileModal'
import useGivenFiles, { downloadGivenFile } from '@/features/manager/given_file/hooks/useGivenFiles'
import type { GivenFile, GivenFileExamination } from '@/features/manager/given_file/types'
import { EXAM_TYPES, FINISHED_STATUSES, formatDateTime, LIFT_CLASS, NOT_STARTED, todayInVietnam } from '@/features/manager/given_file/utils/given_file_helper'
import { formatDate } from '@/utils/format'


export default function ManagerGivenFilePage() {
  const {
    files,
    examinations,
    semesters,
    loading,
    loadError,
    saving,
    refresh,
    setCurrent,
    setExaminationFile,
  } = useGivenFiles()

  const [tab, setTab] = useState('versions')
  const [search, setSearch] = useState('')
  const [semesterId, setSemesterId] = useState('')
  const [isUpload, setIsUpload] = useState(false)
  const [preview, setPreview] = useState<GivenFile>()
  const [makeCurrent, setMakeCurrent] = useState<GivenFile>()
  const [editing, setEditing] = useState<GivenFileExamination>()

  if (loading) return <Loading_Circle />

  if (loadError) {
    return (
      <div className="space-y-3">
        <ErrorBox message={loadError} />

        <Button variant="basic" className={LIFT_CLASS} onClick={refresh}>
          Thử lại
        </Button>
      </div>
    )
  }

  const current = files.find((file) => file.isCurrent)
  const today = todayInVietnam()

  const fileOf = (exam: GivenFileExamination) =>
    files.find((file) => file.givenFileId === exam.givenFileId)
  const semesterCode = (id: string) =>
    semesters.find((semester) => semester.semesterId === id)?.semesterCode ?? ''
  const uses = (id: string) =>
    examinations.filter((exam) => exam.givenFileId === id).length

  const canChange = (exam: GivenFileExamination) =>
    exam.status === NOT_STARTED && today < exam.givenFileLocksOn
  const isOutdated = (exam: GivenFileExamination) =>
    canChange(exam) && !!exam.givenFileId && exam.givenFileId !== current?.givenFileId

  const missing = examinations.filter((exam) => canChange(exam) && !exam.givenFileId).length
  const outdated = examinations.filter(isOutdated).length
  const upcoming = examinations.filter(canChange).length
  const running = examinations.filter(
    (exam) =>
      !FINISHED_STATUSES.includes(exam.status) &&
      exam.givenFileLocksOn <= today &&
      today <= exam.endDate,
  )

  const effectNotice = (
    <GivenFileEffectNotice
      runningNames={running.map((exam) => exam.name)}
      upcomingCount={upcoming}
    />
  )

  const matches = (...values: (string | number)[]) =>
    values.join(' ').toLowerCase().includes(search.trim().toLowerCase())

  const versionColumns: Column<GivenFile>[] = [
    {
      header: 'Phiên bản',
      value: (file) => file.version,
      cell: (file) => (
        <div className="inline-flex min-w-20 flex-col items-center gap-1">
          v{file.version}
          {file.isCurrent && <Badge content="Hiện hành" variant="success" />}
        </div>
      ),
    },
    { header: 'Tên', value: (file) => file.displayName },
    { header: 'Người đăng', value: (file) => file.uploadedByName },
    {
      header: 'Ngày đăng',
      value: (file) => file.createdDate,
      cell: (file) => formatDateTime(file.createdDate),
    },
    {
      header: 'Số kỳ thi dùng',
      value: (file) => uses(file.givenFileId),
      cell: (file) => uses(file.givenFileId) || '—',
    },
  ]

  const examColumns: Column<GivenFileExamination>[] = [
    { header: 'Kỳ thi', value: (exam) => exam.name },
    { header: 'Học kỳ', value: (exam) => semesterCode(exam.semesterId) },
    { header: 'Loại', value: (exam) => EXAM_TYPES[exam.examinationType] ?? '' },
    {
      header: 'Ngày bắt đầu',
      value: (exam) => exam.startDate,
      cell: (exam) => formatDate(exam.startDate),
    },
    {
      header: 'Trạng thái',
      value: (exam) => EXAMINATION_STATUS_LABEL[exam.status],
      cell: (exam) => <Badge content={EXAMINATION_STATUS_LABEL[exam.status]} />,
    },
    {
      header: 'Given file đang áp dụng',
      value: (exam) => fileOf(exam)?.version ?? 0,
      cell: (exam) => {
        const file = fileOf(exam)

        if (!file) {
          return <Badge content="Chưa có" variant={canChange(exam) ? 'danger' : 'default'} />
        }

        return (
          <span className="flex items-center gap-2">
            v{file.version} · {file.displayName}
            {isOutdated(exam) && <Badge content="Bản cũ" variant="danger" />}
          </span>
        )
      },
    },
    {
      header: 'Người đăng',
      value: (exam) => fileOf(exam)?.uploadedByName ?? '',
      cell: (exam) => fileOf(exam)?.uploadedByName ?? '—',
    },
  ]

  const filteredFiles = files.filter((file) =>
    matches(`v${file.version}`, file.displayName, file.uploadedByName, formatDateTime(file.createdDate)),
  )

  const filteredExaminations = examinations.filter((exam) => {
    const file = fileOf(exam)

    return (
      (!semesterId || exam.semesterId === semesterId) &&
      matches(
        exam.name,
        semesterCode(exam.semesterId),
        EXAM_TYPES[exam.examinationType] ?? '',
        EXAMINATION_STATUS_LABEL[exam.status],
        file ? `v${file.version} ${file.displayName} ${file.uploadedByName}` : '',
      )
    )
  })

  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <FiFileText className="h-6 w-6 text-brand-orange" />
            <h1 className="text-xl font-semibold text-text-primary">Quản lý given file</h1>
          </div>

          <p className="mt-1 text-sm text-text-secondary">
            File mẫu bài làm phát cho sinh viên. Muốn sửa: tải về, sửa bằng Word, rồi tải lên thành
            phiên bản mới.
          </p>
        </div>

        <Button className={LIFT_CLASS} onClick={() => setIsUpload(true)}>
          <FiUploadCloud className="h-4 w-4" /> Tải phiên bản mới
        </Button>
      </div>

      {/* Current given file */}
      <CurrentGivenFileCard
        file={current}
        onPreview={setPreview}
        onDownload={downloadGivenFile}
      />

      <Tabs
        tabs={[
          { id: 'versions', label: 'Các phiên bản' },
          { id: 'exams', label: 'Given file theo kỳ thi' },
        ]}
        activeTab={tab}
        onChange={setTab}
      />

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Tìm theo tên, người đăng, phiên bản, kỳ thi..."
          aria-label="Tìm kiếm"
          className="w-full max-w-sm rounded-md border border-border-default bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none focus:border-brand-orange"
        />

        {tab === 'exams' && (
          <select
            value={semesterId}
            onChange={(event) => setSemesterId(event.target.value)}
            aria-label="Học kỳ"
            className="rounded-md border border-border-default bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none focus:border-brand-orange"
          >
            <option value="">Tất cả học kỳ</option>

            {semesters.map((semester) => (
              <option key={semester.semesterId} value={semester.semesterId}>
                {semester.semesterCode}
              </option>
            ))}
          </select>
        )}
      </div>

      {tab === 'versions' ? (
        <SortableTable
          key="versions"
          columns={versionColumns}
          rows={filteredFiles}
          rowKey={(file) => file.givenFileId}
          initialSort={{ column: 0, direction: -1 }}
          actions={(file) => (
            <>
              <Button variant="basic" className={LIFT_CLASS} onClick={() => setPreview(file)}>
                Xem
              </Button>

              {/* <Button variant="basic" className={LIFT_CLASS} onClick={() => downloadGivenFile(file)}>
                Tải về
              </Button> */}

              <Button
                variant="basic"
                className={LIFT_CLASS}
                disabled={file.isCurrent}
                onClick={() => setMakeCurrent(file)}
              >
                Đặt làm hiện hành
              </Button>
            </>
          )}
        />
      ) : (
        <>
          {(missing > 0 || outdated > 0) && (
            <p className="rounded-md border border-warning/40 bg-warning/10 px-4 py-2.5 text-sm">
              Kỳ thi chưa tới ngày thi:{' '}
              {[missing > 0 && `${missing} chưa có given file`, outdated > 0 && `${outdated} đang dùng bản cũ`]
                .filter(Boolean)
                .join(', ')}
              .
            </p>
          )}

          <SortableTable
            key="exams"
            columns={examColumns}
            rows={filteredExaminations}
            rowKey={(exam) => exam.examinationId}
            initialSort={{ column: 3, direction: -1 }}
            actions={(exam) => {
              const file = fileOf(exam)

              return (
                <>
                  {file && (
                    <Button variant="basic" className={LIFT_CLASS} onClick={() => setPreview(file)}>
                      Xem
                    </Button>
                  )}

                  {canChange(exam) ? (
                    <Button
                      variant="basic"
                      className={LIFT_CLASS}
                      disabled={files.length === 0}
                      onClick={() => setEditing(exam)}
                    >
                      Đổi given file
                    </Button>
                  ) : (
                    <span
                      className="flex items-center gap-1 px-2 text-xs text-text-muted"
                      title={`Không đổi được từ ngày ${formatDate(exam.givenFileLocksOn)} (ngày thi) hoặc khi kỳ thi đã kết thúc`}
                    >
                      <FiLock className="h-3 w-3" /> Đã khóa
                    </span>
                  )}
                </>
              )
            }}
          />
        </>
      )}

      {/* Upload modal */}
      {isUpload && (
        <UploadGivenFileModal
          onClose={() => setIsUpload(false)}
          onCreated={refresh}
          notice={effectNotice}
        />
      )}

      {/* Preview modal */}
      {preview && (
        <GivenFilePreviewModal file={preview} onClose={() => setPreview(undefined)} />
      )}

      {/* Confirm set current modal */}
      {makeCurrent && (
        <ConfirmSetCurrentModal
          file={makeCurrent}
          notice={effectNotice}
          saving={saving}
          onClose={() => setMakeCurrent(undefined)}
          onConfirm={setCurrent}
        />
      )}

      {/* Change examination given file modal */}
      {editing && (
        <ChangeExaminationGivenFileModal
          key={editing.examinationId}
          examination={editing}
          files={files}
          currentFileId={current?.givenFileId}
          saving={saving}
          onClose={() => setEditing(undefined)}
          onSave={setExaminationFile}
        />
      )}
    </div>
  )
}