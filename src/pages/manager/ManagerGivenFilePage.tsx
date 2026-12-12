import { useState } from 'react'
import { FiDownload, FiEye, FiFileText, FiLock, FiUploadCloud } from 'react-icons/fi'
import Badge from '@/components/ui/badge'
import Button from '@/components/ui/button'
import Loading_Circle from '@/components/ui/loading_circle'
import Modal from '@/components/ui/modal'
import Tabs from '@/components/ui/tabs'
import { EXAMINATION_STATUS_LABEL } from '@/features/admin/management/examination/types/examination.type'
import ErrorBox from '@/features/manager/given_file/components/ErrorBox'
import GivenFilePreviewModal from '@/features/manager/given_file/components/GivenFilePreviewModal'
import SortableTable, { type Column } from '@/features/manager/given_file/components/SortableTable'
import UploadGivenFileModal from '@/features/manager/given_file/components/UploadGivenFileModal'
import useGivenFiles, { downloadGivenFile } from '@/features/manager/given_file/hooks/useGivenFiles'
import type { GivenFile, GivenFileExamination } from '@/features/manager/given_file/types'

// Indexed by the backend ExaminationType enum.
const EXAM_TYPES = ['RE', 'PE', '3W', 'RE_3W']
const NOT_STARTED = 0
const FINISHED = [2, 3, 4] // Closed, Completed, Cancelled

// yyyy-MM-dd in Vietnam, comparable with the dates the API sends.
const todayInVietnam = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' })
const formatDate = (date: string) => new Date(date).toLocaleDateString('vi-VN')

const formatDateTime = (iso: string) => new Date(iso).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })

// Lift on hover, only for the buttons of this screen.
const lift = 'transition hover:-translate-y-px hover:shadow-sm active:translate-y-0'

export default function ManagerGivenFilePage() {
  const { files, examinations, semesters, loading, loadError, refresh, upload, setCurrent, setExaminationFile } = useGivenFiles()
  const [tab, setTab] = useState('versions')
  const [search, setSearch] = useState('')
  const [semesterId, setSemesterId] = useState('')
  const [isUpload, setIsUpload] = useState(false)
  const [preview, setPreview] = useState<GivenFile>()
  const [makeCurrent, setMakeCurrent] = useState<GivenFile>()
  const [editing, setEditing] = useState<GivenFileExamination>()
  const [selectedFileId, setSelectedFileId] = useState('')
  const [actionError, setActionError] = useState('')

  if (loading) return <Loading_Circle />
  if (loadError)
    return (
      <div className="space-y-3">
        <ErrorBox message={loadError} />
        <Button variant="basic" className={lift} onClick={refresh}>Thử lại</Button>
      </div>
    )

  const current = files.find((f) => f.isCurrent)
  const fileOf = (exam: GivenFileExamination) => files.find((f) => f.givenFileId === exam.givenFileId)
  const semesterCode = (id: string) => semesters.find((s) => s.semesterId === id)?.semesterCode ?? ''
  const uses = (id: string) => examinations.filter((e) => e.givenFileId === id).length
  const today = todayInVietnam()
  const canChange = (exam: GivenFileExamination) => exam.status === NOT_STARTED && today < exam.givenFileLocksOn
  const isOutdated = (exam: GivenFileExamination) =>
    canChange(exam) && !!exam.givenFileId && exam.givenFileId !== current?.givenFileId
  const missing = examinations.filter((e) => canChange(e) && !e.givenFileId).length
  const outdated = examinations.filter(isOutdated).length
  const running = examinations.filter(
    (e) => !FINISHED.includes(e.status) && e.givenFileLocksOn <= today && today <= e.endDate,
  )
  const upcoming = examinations.filter(canChange).length

  // What making another version current does and does not change.
  const effectNotice = (
    <div className="space-y-1 rounded-md border border-warning/40 bg-warning/10 px-3 py-2 text-sm">
      {running.length > 0 && (
        <p>
          Kỳ thi <b>{running.map((e) => e.name).join(', ')}</b> hiện đang diễn ra và vẫn giữ given file cũ.
        </p>
      )}
      <p>Bản hiện hành mới chỉ có hiệu lực với kỳ thi tạo từ bây giờ.</p>
      {upcoming > 0 && (
        <p>{upcoming} kỳ thi chưa tới ngày thi cũng giữ given file đang gắn; muốn đổi thì vào tab "Given file theo kỳ thi".</p>
      )}
    </div>
  )

  const closeConfirm = () => {
    setMakeCurrent(undefined)
    setActionError('')
  }
  const closeEditor = () => {
    setEditing(undefined)
    setActionError('')
  }

  const matches = (...values: (string | number)[]) =>
    values.join(' ').toLowerCase().includes(search.trim().toLowerCase())

  const versionColumns: Column<GivenFile>[] = [
    {
      header: 'Phiên bản',
      value: (f) => f.version,
      cell: (f) => (
        <div className="inline-flex min-w-20 flex-col items-center gap-1">
          v{f.version}
          {f.isCurrent && <Badge content="Hiện hành" variant="success" />}
        </div>
      ),
    },
    { header: 'Tên', value: (f) => f.displayName },
    { header: 'Người đăng', value: (f) => f.uploadedByName },
    { header: 'Ngày đăng', value: (f) => f.createdDate, cell: (f) => formatDateTime(f.createdDate) },
    { header: 'Số kỳ thi dùng', value: (f) => uses(f.givenFileId), cell: (f) => uses(f.givenFileId) || '—' },
  ]

  const examColumns: Column<GivenFileExamination>[] = [
    { header: 'Kỳ thi', value: (e) => e.name },
    { header: 'Học kỳ', value: (e) => semesterCode(e.semesterId) },
    { header: 'Loại', value: (e) => EXAM_TYPES[e.examinationType] ?? '' },
    { header: 'Ngày bắt đầu', value: (e) => e.startDate, cell: (e) => formatDate(e.startDate) },
    {
      header: 'Trạng thái',
      value: (e) => EXAMINATION_STATUS_LABEL[e.status],
      cell: (e) => <Badge content={EXAMINATION_STATUS_LABEL[e.status]} />,
    },
    {
      header: 'Given file đang áp dụng',
      value: (e) => fileOf(e)?.version ?? 0,
      cell: (e) => {
        const file = fileOf(e)
        if (!file) return <Badge content="Chưa có" variant={canChange(e) ? 'danger' : 'default'} />
        return (
          <span className="flex items-center gap-2">
            v{file.version} · {file.displayName}
            {isOutdated(e) && <Badge content="Bản cũ" variant="danger" />}
          </span>
        )
      },
    },
    { header: 'Người đăng', value: (e) => fileOf(e)?.uploadedByName ?? '', cell: (e) => fileOf(e)?.uploadedByName ?? '—' },
  ]

  const openEditor = (exam: GivenFileExamination) => {
    setEditing(exam)
    setSelectedFileId(exam.givenFileId ?? current?.givenFileId ?? '')
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <FiFileText className="h-6 w-6 text-brand-orange" />
            <h1 className="text-xl font-semibold text-text-primary">Quản lý given file</h1>
          </div>
          <p className="mt-1 text-sm text-text-secondary">
            File mẫu bài làm phát cho sinh viên. Muốn sửa: tải về, sửa bằng Word, rồi tải lên thành phiên bản mới.
          </p>
        </div>
        <Button className={lift} onClick={() => setIsUpload(true)}>
          <FiUploadCloud className="h-4 w-4" /> Tải phiên bản mới
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-5 rounded-lg border border-border-default bg-bg-surface px-6 py-5">
        {current ? (
          <>
            <div className="min-w-52 flex-1 space-y-2">
              <Badge content="Đang dùng cho kỳ thi mới" variant="success" />
              <p className="text-lg font-medium text-text-primary">{current.displayName}</p>
              <p className="text-sm text-text-secondary">
                Phiên bản {current.version} · {current.uploadedByName} · {formatDateTime(current.createdDate)}
              </p>
            </div>
            <Button variant="basic" className={lift} onClick={() => setPreview(current)}>
              <FiEye className="h-4 w-4" /> Xem
            </Button>
            <Button variant="basic" className={lift} onClick={() => downloadGivenFile(current)}>
              <FiDownload className="h-4 w-4" /> Tải về
            </Button>
          </>
        ) : (
          <p className="text-sm text-text-secondary">Chưa có given file nào. Hãy tải lên phiên bản đầu tiên.</p>
        )}
      </div>

      <Tabs
        tabs={[{ id: 'versions', label: 'Các phiên bản' }, { id: 'exams', label: 'Given file theo kỳ thi' }]}
        activeTab={tab}
        onChange={setTab}
      />

      <div className="flex flex-wrap gap-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm theo tên, người đăng, phiên bản, kỳ thi..."
          aria-label="Tìm kiếm"
          className="w-full max-w-sm rounded-md border border-border-default bg-bg-primary px-3 py-2 text-sm"
        />
        {tab === 'exams' && (
          <select
            value={semesterId}
            onChange={(e) => setSemesterId(e.target.value)}
            aria-label="Học kỳ"
            className="rounded-md border border-border-default bg-bg-primary px-3 py-2 text-sm"
          >
            <option value="">Tất cả học kỳ</option>
            {semesters.map((s) => (
              <option key={s.semesterId} value={s.semesterId}>{s.semesterCode}</option>
            ))}
          </select>
        )}
      </div>

      {tab === 'versions' ? (
        <SortableTable
          key="versions"
          columns={versionColumns}
          rows={files.filter((f) => matches(`v${f.version}`, f.displayName, f.uploadedByName, formatDateTime(f.createdDate)))}
          rowKey={(f) => f.givenFileId}
          initialSort={{ column: 0, direction: -1 }}
          actions={(f) => (
            <>
              <Button variant="basic" className={lift} onClick={() => setPreview(f)}>Xem</Button>
              <Button variant="basic" className={lift} onClick={() => downloadGivenFile(f)}>Tải về</Button>
              <Button variant="basic" className={lift} disabled={f.isCurrent} onClick={() => setMakeCurrent(f)}>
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
              {[missing && `${missing} chưa có given file`, outdated && `${outdated} đang dùng bản cũ`]
                .filter(Boolean)
                .join(', ')}
              .
            </p>
          )}
          <SortableTable
            key="exams"
            columns={examColumns}
            rows={examinations.filter((e) => {
              const file = fileOf(e)
              return (
                (!semesterId || e.semesterId === semesterId) &&
                matches(
                  e.name,
                  semesterCode(e.semesterId),
                  EXAM_TYPES[e.examinationType] ?? '',
                  EXAMINATION_STATUS_LABEL[e.status],
                  file ? `v${file.version} ${file.displayName} ${file.uploadedByName}` : '',
                )
              )
            })}
            rowKey={(e) => e.examinationId}
            initialSort={{ column: 3, direction: -1 }}
            actions={(e) => {
              const file = fileOf(e)
              return (
                <>
                  {file && <Button variant="basic" className={lift} onClick={() => setPreview(file)}>Xem</Button>}
                  {canChange(e) ? (
                    <Button variant="basic" className={lift} disabled={files.length === 0} onClick={() => openEditor(e)}>
                      Đổi given file
                    </Button>
                  ) : (
                    <span
                      className="flex items-center gap-1 px-2 text-xs text-text-muted"
                      title={`Không đổi được từ ngày ${formatDate(e.givenFileLocksOn)} (ngày thi) hoặc khi kỳ thi đã kết thúc`}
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

      {isUpload && <UploadGivenFileModal onClose={() => setIsUpload(false)} onUpload={upload} notice={effectNotice} />}
      {preview && <GivenFilePreviewModal file={preview} onClose={() => setPreview(undefined)} />}

      <Modal open={!!makeCurrent} onClose={closeConfirm} title="Đặt làm hiện hành?">
        {makeCurrent && (
          <div className="space-y-4 px-5 py-4">
            <p className="text-sm">
              Đặt <b>v{makeCurrent.version} · {makeCurrent.displayName}</b> làm bản hiện hành.
            </p>
            {effectNotice}
            <ErrorBox message={actionError} />
            <div className="flex justify-end gap-2">
              <Button variant="basic" onClick={closeConfirm}>Hủy</Button>
              <Button
                onClick={async () => {
                  const failure = await setCurrent(makeCurrent.givenFileId)
                  if (failure) setActionError(failure)
                  else closeConfirm()
                }}
              >
                Đồng ý
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={!!editing} onClose={closeEditor} title={editing && `Đổi given file cho kỳ thi ${editing.name}`}>
        {editing && (
          <div className="space-y-4 px-5 py-4">
            <label className="block text-sm font-medium">
              Given file phát cho sinh viên
              <select
                value={selectedFileId}
                onChange={(e) => setSelectedFileId(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-border-default bg-bg-primary px-3 py-2 text-sm font-normal"
              >
                {files.map((f) => (
                  <option key={f.givenFileId} value={f.givenFileId}>
                    v{f.version} · {f.displayName}
                    {f.givenFileId === editing.givenFileId ? ' (kỳ này đang dùng)' : f.isCurrent ? ' (hiện hành)' : ''}
                  </option>
                ))}
              </select>
            </label>
            <p className="text-xs text-text-secondary">
              Chỉ đổi được trước ngày thi ({formatDate(editing.givenFileLocksOn)}).
            </p>
            <ErrorBox message={actionError} />
            <div className="flex justify-end gap-2">
              <Button variant="basic" onClick={closeEditor}>Hủy</Button>
              <Button
                disabled={!selectedFileId}
                onClick={async () => {
                  const failure = await setExaminationFile(editing.examinationId, selectedFileId)
                  if (failure) setActionError(failure)
                  else closeEditor()
                }}
              >
                Lưu
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
