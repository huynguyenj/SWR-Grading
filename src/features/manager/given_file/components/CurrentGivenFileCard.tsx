import { FiDownload, FiEye } from 'react-icons/fi'
import Badge from '@/components/ui/badge'
import Button from '@/components/ui/button'
import type { GivenFile } from '@/features/manager/given_file/types'
import { formatDateTime, LIFT_CLASS } from '../utils/given_file_helper'
interface CurrentGivenFileCardProps {
  file?: GivenFile
  onPreview: (file: GivenFile) => void
  onDownload: (file: GivenFile) => void
}

export default function CurrentGivenFileCard({
  file,
  onPreview,
  onDownload,
}: CurrentGivenFileCardProps) {
  return (
    <div className="flex flex-wrap items-center gap-5 rounded-lg border border-border-default bg-bg-surface px-6 py-5">
      {file ? (
        <>
          <div className="min-w-52 flex-1 space-y-2">
            <Badge content="Đang dùng cho kỳ thi mới" variant="success" />

            <p className="text-lg font-medium text-text-primary">{file.displayName}</p>

            <p className="text-sm text-text-secondary">
              Phiên bản {file.version} · {file.uploadedByName} · {formatDateTime(file.createdDate)}
            </p>
          </div>

          <Button variant="basic" className={LIFT_CLASS} onClick={() => onPreview(file)}>
            <FiEye className="h-4 w-4" /> Xem
          </Button>

          <Button variant="basic" className={LIFT_CLASS} onClick={() => onDownload(file)}>
            <FiDownload className="h-4 w-4" /> Tải về
          </Button>
        </>
      ) : (
        <p className="text-sm text-text-secondary">
          Chưa có given file nào. Hãy tải lên phiên bản đầu tiên.
        </p>
      )}
    </div>
  )
}