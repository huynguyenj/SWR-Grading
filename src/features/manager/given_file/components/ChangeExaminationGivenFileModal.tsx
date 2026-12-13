import { useState } from 'react'
import Button from '@/components/ui/button'
import Modal from '@/components/ui/modal'
import type { GivenFile, GivenFileExamination } from '@/features/manager/given_file/types'
import { formatDate } from '@/utils/format'

interface ChangeExaminationGivenFileModalProps {
  examination: GivenFileExamination
  files: GivenFile[]
  currentFileId?: string
  saving: boolean
  onClose: () => void
  onSave: (examinationId: string, givenFileId: string) => Promise<boolean>
}

export default function ChangeExaminationGivenFileModal({
  examination,
  files,
  currentFileId,
  saving,
  onClose,
  onSave,
}: ChangeExaminationGivenFileModalProps) {
  const [selectedFileId, setSelectedFileId] = useState(
    examination.givenFileId ?? currentFileId ?? '',
  )

  const handleSave = async () => {
    const success = await onSave(examination.examinationId, selectedFileId)

    if (success) {
      onClose()
    }
  }

  return (
    <Modal
      open={true}
      onClose={onClose}
      title={`Đổi given file cho kỳ thi ${examination.name}`}
    >
      <div className="space-y-4 px-5 py-4">
        <label className="block text-sm font-medium text-text-primary">
          Given file phát cho sinh viên

          <select
            value={selectedFileId}
            onChange={(event) => setSelectedFileId(event.target.value)}
            className="mt-1.5 w-full rounded-md border border-border-default bg-bg-primary px-3 py-2 text-sm font-normal text-text-primary outline-none focus:border-brand-orange"
          >
            {files.map((file) => (
              <option key={file.givenFileId} value={file.givenFileId}>
                v{file.version} · {file.displayName}
                {file.givenFileId === examination.givenFileId
                  ? ' (kỳ này đang dùng)'
                  : file.isCurrent
                    ? ' (hiện hành)'
                    : ''}
              </option>
            ))}
          </select>
        </label>

        <p className="text-xs text-text-secondary">
          Chỉ đổi được trước ngày thi ({formatDate(examination.givenFileLocksOn)}).
        </p>

        <div className="flex justify-end gap-2">
          <Button variant="basic" onClick={onClose} disabled={saving}>
            Hủy
          </Button>

          <Button onClick={handleSave} disabled={!selectedFileId || saving}>
            {saving ? 'Đang lưu...' : 'Lưu'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}