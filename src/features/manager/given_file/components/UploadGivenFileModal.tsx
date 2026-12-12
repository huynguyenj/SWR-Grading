import { useState, type ReactNode } from 'react'
import { FiUploadCloud } from 'react-icons/fi'
import Button from '@/components/ui/button'
import Modal from '@/components/ui/modal'
import DocxView from './DocxView'
import ErrorBox from './ErrorBox'

const MAX_SIZE = 10 * 1024 * 1024

interface UploadGivenFileModalProps {
  onClose: () => void
  onUpload: (file: File, displayName: string) => Promise<string>
  notice: ReactNode
}

export default function UploadGivenFileModal({ onClose, onUpload, notice }: UploadGivenFileModalProps) {
  const [file, setFile] = useState<File | null>(null)
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [serverError, setServerError] = useState('')
  const [previewed, setPreviewed] = useState<File>()

  const pick = (picked?: File) => {
    if (!picked) return
    const problem = !/\.docx$/i.test(picked.name) ? 'Chỉ nhận file .docx' : picked.size > MAX_SIZE ? 'File lớn hơn 10 MB' : ''
    setError(problem)
    setServerError('')
    setFile(problem ? null : picked)
  }

  const submit = async () => {
    if (!file) return
    setSaving(true)
    setServerError('')
    const failure = await onUpload(file, name)
    if (!failure) return onClose()
    setServerError(failure)
    setSaving(false)
  }

  return (
    <Modal open onClose={onClose} title="Tải phiên bản mới" maxWidth={file ? '2xl' : undefined}>
      <div className="space-y-4 px-5 py-4">
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault()
            pick(e.dataTransfer.files[0])
          }}
          className={`flex cursor-pointer flex-col items-center gap-1 rounded-md border-2 border-dashed ${error ? 'border-danger' : 'border-border-default'} px-4 py-6 text-center text-sm text-text-muted transition-colors focus-within:border-brand-orange hover:border-brand-orange/60 hover:bg-bg-muted/40`}
        >
          <FiUploadCloud className="h-5 w-5" />
          <span>{file ? file.name : 'Kéo file vào đây hoặc bấm để chọn'}</span>
          <span className="text-xs">Chỉ .docx, tối đa 10 MB</span>
          <input type="file" accept=".docx" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
        </label>
        {error && <p className="text-xs text-danger">{error}</p>}

        {/* Nothing is sent until "Tải lên": a wrong pick can still be swapped here. */}
        {file && (
          <DocxView
            key={`${file.name}-${file.size}-${file.lastModified}`}
            load={async () => file}
            className="h-[35vh]"
            checkQuestions
            onSettled={() => setPreviewed(file)}
          />
        )}

        <label className="block text-sm font-medium text-text-primary">
          Tên hiển thị
          <input
            value={name}
            maxLength={255}
            onChange={(e) => setName(e.target.value)}
            placeholder="Để trống sẽ lấy tên file"
            className="mt-1.5 w-full rounded-md border border-border-default bg-bg-primary px-3 py-2 text-sm font-normal"
          />
        </label>
        {notice}
        <ErrorBox message={serverError} />

        <div className="flex justify-end gap-2">
          <Button variant="basic" onClick={onClose}>Hủy</Button>
          <Button disabled={!file || previewed !== file || saving} onClick={submit}>{saving ? 'Đang tải...' : 'Tải lên'}</Button>
        </div>
      </div>
    </Modal>
  )
}
