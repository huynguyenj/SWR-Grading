import type { ReactNode } from 'react'
import Button from '@/components/ui/button'
import Modal from '@/components/ui/modal'
import type { GivenFile } from '@/features/manager/given_file/types'

interface ConfirmSetCurrentModalProps {
  file: GivenFile
  notice: ReactNode
  saving: boolean
  onClose: () => void
  onConfirm: (givenFileId: string) => Promise<boolean>
}

export default function ConfirmSetCurrentModal({
  file,
  notice,
  saving,
  onClose,
  onConfirm,
}: ConfirmSetCurrentModalProps) {
  const handleConfirm = async () => {
    const success = await onConfirm(file.givenFileId)

    if (success) {
      onClose()
    }
  }

  return (
    <Modal open={true} onClose={onClose} title="Đặt làm hiện hành?">
      <div className="space-y-4 px-5 py-4">
        <p className="text-sm">
          Đặt <b>v{file.version} · {file.displayName}</b> làm bản hiện hành.
        </p>

        {notice}

        <div className="flex justify-end gap-2">
          <Button variant="basic" onClick={onClose} disabled={saving}>
            Hủy
          </Button>

          <Button onClick={handleConfirm} disabled={saving}>
            {saving ? 'Đang lưu...' : 'Đồng ý'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}