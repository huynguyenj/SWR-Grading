import { useState } from 'react'
import { FiDownload, FiEye, FiFileText, FiLock, FiUploadCloud } from 'react-icons/fi'
import Badge from '@/components/ui/badge'
import Button from '@/components/ui/button'
import Loading_Circle from '@/components/ui/loading_circle'
import Modal from '@/components/ui/modal'
import Tabs from '@/components/ui/tabs'
import { EXAMINATION_STATUS_LABEL } from '@/features/admin/management/examination/types/examination.type'
import GivenFilePreviewModal from '@/features/manager/given_file/components/GivenFilePreviewModal'
import SortableTable, { type Column } from '@/features/manager/given_file/components/SortableTable'
import UploadGivenFileModal from '@/features/manager/given_file/components/UploadGivenFileModal'
import useGivenFiles, { downloadGivenFile } from '@/features/manager/given_file/hooks/useGivenFiles'
import type { GivenFile, GivenFileExamination } from '@/features/manager/given_file/types'

// Indexed by the backend ExaminationType enum.
const EXAM_TYPES = ['RE', 'PE', '3W', 'RE_3W']
const NOT_STARTED = 0

const formatDateTime = (iso: string) => new Date(iso).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })

// Lift on hover, only for the buttons of this screen.
const lift = 'transition hover:-translate-y-px hover:shadow-sm active:translate-y-0'

export default function ManagerGivenFilePage() {
  const { files, examinations, semesters, loading, upload, setCurrent, setExaminationFile } = useGivenFiles()
  const [tab, setTab] = useState('versions')
  const [search, setSearch] = useState('')
  const [semesterId, setSemesterId] = useState('')
  const [isUpload, setIsUpload] = useState(false)
  const [preview, setPreview] = useState<GivenFile>()
  const [makeCurrent, setMakeCurrent] = useState<GivenFile>()
  const [editing, setEditing] = useState<GivenFileExamination>()
  const [selectedFileId, setSelectedFileId] = useState('')

  if (loading) return <Loading_Circle />

  const current = files.find((f) => f.isCurrent)
  const fileOf = (exam: GivenFileExamination) => files.find((f) => f.givenFileId === exam.givenFileId)
  const semesterCode = (id: string) => semesters.find((s) => s.semesterId === id)?.semesterCode ?? ''
  const uses = (id: string) => examinations.filter((e) => e.givenFileId === id).length
  const isOutdated = (exam: GivenFileExamination) =>
    exam.status === NOT_STARTED && !!exam.givenFileId && exam.givenFileId !== current?.givenFileId
  const missing = examinations.filter((e) => e.status === NOT_STARTED && !e.givenFileId).length
  const outdated = examinations.filter(isOutdated).length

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
    { header: 'Ngày bắt đầu', value: (e) => e.startDate, cell: (e) => new Date(e.startDate).toLocaleDateString('vi-VN') },
    {
      header: 'Trạng thái',
      value: (e) => EXAMINATION_STATUS_LABEL[e.status],
      cell: (e) => <Badge content={EXAMINATION_STATUS_LABEL[e.status]} />,
    },
    {
      header: 'Phiên bản mẫu bài làm',
      value: (e) => fileOf(e)?.version ?? 0,
      cell: (e) => {
        const file = fileOf(e)
        if (!file) return <Badge content="Chưa có" variant={e.status === NOT_STARTED ? 'danger' : 'default'} />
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
            <h1 className="text-xl font-semibold text-text-primary">Quản lý mẫu bài làm</h1>
          </div>
          <p className="mt-1 text-sm text-text-secondary">
            File mẫu (given file) phát cho sinh viên. Muốn sửa: tải về, sửa bằng Word, rồi tải lên thành phiên bản mới.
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
          <p className="text-sm text-text-secondary">Chưa có mẫu bài làm nào. Hãy tải lên phiên bản đầu tiên.</p>
        )}
      </div>

      <Tabs
        tabs={[{ id: 'versions', label: 'Các phiên bản' }, { id: 'exams', label: 'Kỳ thi đang dùng' }]}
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
              Kỳ thi chưa diễn ra:{' '}
              {[missing && `${missing} chưa có mẫu bài làm`, outdated && `${outdated} đang dùng bản cũ`]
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
                  {e.status === NOT_STARTED ? (
                    <Button variant="basic" className={lift} disabled={files.length === 0} onClick={() => openEditor(e)}>
                      Đổi file
                    </Button>
                  ) : (
                    <span className="flex items-center gap-1 px-2 text-xs text-text-muted">
                      <FiLock className="h-3 w-3" /> Đã khóa
                    </span>
                  )}
                </>
              )
            }}
          />
        </>
      )}

      {isUpload && <UploadGivenFileModal onClose={() => setIsUpload(false)} onUpload={upload} />}
      {preview && <GivenFilePreviewModal file={preview} onClose={() => setPreview(undefined)} />}

      <Modal open={!!makeCurrent} onClose={() => setMakeCurrent(undefined)} title="Đặt làm hiện hành?">
        {makeCurrent && (
          <div className="space-y-4 px-5 py-4">
            <p className="text-sm">
              Kỳ thi tạo từ bây giờ sẽ dùng <b>v{makeCurrent.version} · {makeCurrent.displayName}</b>. Kỳ thi đã tạo không đổi.
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="basic" onClick={() => setMakeCurrent(undefined)}>Hủy</Button>
              <Button
                onClick={async () => {
                  if (await setCurrent(makeCurrent.givenFileId)) setMakeCurrent(undefined)
                }}
              >
                Đồng ý
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={!!editing} onClose={() => setEditing(undefined)} title={editing && `Đổi mẫu bài làm · ${editing.name}`}>
        {editing && (
          <div className="space-y-4 px-5 py-4">
            <label className="block text-sm font-medium">
              Phiên bản
              <select
                value={selectedFileId}
                onChange={(e) => setSelectedFileId(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-border-default bg-bg-primary px-3 py-2 text-sm font-normal"
              >
                {files.map((f) => (
                  <option key={f.givenFileId} value={f.givenFileId}>v{f.version} · {f.displayName}</option>
                ))}
              </select>
            </label>
            <p className="text-xs text-text-secondary">Chỉ đổi được khi kỳ thi chưa diễn ra.</p>
            <div className="flex justify-end gap-2">
              <Button variant="basic" onClick={() => setEditing(undefined)}>Hủy</Button>
              <Button
                disabled={!selectedFileId}
                onClick={async () => {
                  if (await setExaminationFile(editing.examinationId, selectedFileId)) setEditing(undefined)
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
